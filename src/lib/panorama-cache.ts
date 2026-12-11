import type { Scene } from "@/data/scenes";

export interface CachedPanorama {
  url: string;
  objectUrl: string;
  sizeBytes: number;
  decoded: boolean;
  lastUsedAt: number;
}

interface PreloadOptions {
  priority?: "high" | "low" | "auto";
}

const MAX_CACHED_ENTRIES = 10;
const MAX_CACHED_BYTES = 48 * 1024 * 1024; // 48 MB Blob budget

class PanoramaLRUCache {
  private cache = new Map<string, CachedPanorama>();
  private inFlight = new Map<string, Promise<CachedPanorama>>();
  private protectedUrls = new Set<string>();
  private listeners = new Set<() => void>();
  private totalBytes = 0;

  /** Protect active/critical URLs from LRU eviction */
  setProtected(urls: string[]) {
    this.protectedUrls = new Set(urls);
  }

  has(url: string): boolean {
    return this.cache.has(url);
  }

  /** Returns cached blob: objectUrl if present and refreshes LRU recency, else original url */
  resolveUrl(url: string): string {
    const entry = this.cache.get(url);
    if (!entry) return url;
    this.touch(url, entry);
    return entry.objectUrl;
  }

  get(url: string): CachedPanorama | undefined {
    const entry = this.cache.get(url);
    if (entry) {
      this.touch(url, entry);
    }
    return entry;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn());
  }

  private touch(url: string, entry: CachedPanorama) {
    entry.lastUsedAt = Date.now();
    // Re-insert to move to end (most recently used)
    this.cache.delete(url);
    this.cache.set(url, entry);
  }

  private evictIfNeeded() {
    if (
      this.cache.size <= MAX_CACHED_ENTRIES &&
      this.totalBytes <= MAX_CACHED_BYTES
    ) {
      return;
    }

    for (const [key, entry] of this.cache.entries()) {
      if (
        this.cache.size <= MAX_CACHED_ENTRIES &&
        this.totalBytes <= MAX_CACHED_BYTES
      ) {
        break;
      }
      if (this.protectedUrls.has(key)) continue;

      this.cache.delete(key);
      this.totalBytes = Math.max(0, this.totalBytes - entry.sizeBytes);
      try {
        URL.revokeObjectURL(entry.objectUrl);
      } catch {
        // Ignore revoke errors
      }
    }
  }

  /** Fetch & decode a panorama asynchronously off the main thread */
  async preload(
    url: string,
    options: PreloadOptions = {}
  ): Promise<CachedPanorama> {
    const existing = this.cache.get(url);
    if (existing) {
      this.touch(url, existing);
      return existing;
    }

    const pending = this.inFlight.get(url);
    if (pending) return pending;

    const promise = (async () => {
      const fetchInit: RequestInit & { priority?: string } = {
        cache: "force-cache",
      };
      if (options.priority) {
        fetchInit.priority = options.priority;
      }

      const response = await fetch(url, fetchInit);
      if (!response.ok) {
        throw new Error(`Failed to fetch panorama (${response.status}): ${url}`);
      }

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);

      // Decode bitmap asynchronously off the main thread before inserting into cache
      let decoded = false;
      try {
        const img = new Image();
        img.decoding = "async";
        img.src = objectUrl;
        if (typeof img.decode === "function") {
          await img.decode();
          decoded = true;
        } else {
          await new Promise<void>((resolve, reject) => {
            img.onload = () => resolve();
            img.onerror = () => reject(new Error(`Image load error: ${url}`));
          });
          decoded = true;
        }
      } catch {
        // Even if decode() rejects on an unusual browser, the blob objectUrl is still valid
        decoded = false;
      }

      const entry: CachedPanorama = {
        url,
        objectUrl,
        sizeBytes: blob.size,
        decoded,
        lastUsedAt: Date.now(),
      };

      this.cache.set(url, entry);
      this.totalBytes += blob.size;
      this.evictIfNeeded();
      this.notify();
      return entry;
    })();

    this.inFlight.set(url, promise);
    try {
      return await promise;
    } finally {
      this.inFlight.delete(url);
    }
  }

  /**
   * Smart Adjacent-Scene Prefetching:
   * Immediately warms all 1-hop outgoing hotspot targets from the current scene,
   * then optionally warms 2-hop neighbors during browser idle time.
   */
  prefetchAdjacent<K extends string>(
    currentKey: K,
    scenesMap: Record<K, Scene>,
    onProgress?: () => void
  ): () => void {
    let cancelled = false;
    const currentScene = scenesMap[currentKey];
    if (!currentScene) return () => {};

    const oneHopKeys = Array.from(
      new Set(
        currentScene.hotspots
          .map((h) => h.target as K)
          .filter((k) => k !== currentKey && Boolean(scenesMap[k]))
      )
    );

    const twoHopKeys = Array.from(
      new Set(
        oneHopKeys.flatMap((k) =>
          (scenesMap[k]?.hotspots ?? [])
            .map((h) => h.target as K)
            .filter(
              (target) =>
                target !== currentKey &&
                !oneHopKeys.includes(target) &&
                Boolean(scenesMap[target])
            )
        )
      )
    );

    // Protect current scene + immediate outgoing scenes from eviction
    this.setProtected([
      currentScene.image,
      ...oneHopKeys.map((k) => scenesMap[k].image),
    ]);

    const scheduleIdle = (fn: () => void, delayMs: number) => {
      if (typeof window !== "undefined" && "requestIdleCallback" in window) {
        const id = (
          window as unknown as {
            requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
            cancelIdleCallback: (id: number) => void;
          }
        ).requestIdleCallback(fn, { timeout: delayMs });
        return () => {
          (
            window as unknown as { cancelIdleCallback: (id: number) => void }
          ).cancelIdleCallback(id);
        };
      }
      const tid = globalThis.setTimeout(fn, delayMs);
      return () => globalThis.clearTimeout(tid);
    };

    const cancels: Array<() => void> = [];

    // Prefetch 1-hop outgoing rooms first (staggered slightly after scene settle)
    cancels.push(
      scheduleIdle(async () => {
        if (cancelled) return;
        await Promise.allSettled(
          oneHopKeys.map(async (key) => {
            if (cancelled) return;
            await this.preload(scenesMap[key].image, { priority: "low" });
            if (!cancelled) onProgress?.();
          })
        );

        // Once 1-hop targets are ready, quietly warm 2-hop rooms
        if (!cancelled && twoHopKeys.length > 0) {
          cancels.push(
            scheduleIdle(async () => {
              for (const key of twoHopKeys) {
                if (cancelled) break;
                try {
                  await this.preload(scenesMap[key].image, { priority: "low" });
                  if (!cancelled) onProgress?.();
                } catch {
                  // Ignore background prefetch errors
                }
              }
            }, 600)
          );
        }
      }, 180)
    );

    return () => {
      cancelled = true;
      cancels.forEach((c) => c());
    };
  }

  /** Clear non-protected entries or entire cache */
  clearAll() {
    for (const entry of this.cache.values()) {
      try {
        URL.revokeObjectURL(entry.objectUrl);
      } catch {
        // Ignore
      }
    }
    this.cache.clear();
    this.totalBytes = 0;
    this.notify();
  }
}

export const panoramaCache = new PanoramaLRUCache();
