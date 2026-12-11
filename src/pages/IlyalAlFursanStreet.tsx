import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "pannellum/build/pannellum.js";
import "pannellum/build/pannellum.css";
import {
  ilyalAlFursanScenes,
  type fursanSceneKey,
} from "@/data/ilyal-al-fursan";
import { panoramaCache } from "@/lib/panorama-cache";
import { ambientSound } from "@/lib/ambient-audio";
import TourHeader from "@/components/TourHeader";
import SceneDock, { type DockSceneItem } from "@/components/SceneDock";
import { useNavigate } from "react-router-dom";
import type {
  PannellumSceneConfig,
  PannellumViewerInstance,
} from "@/types/pannellum";

const HOTSPOT_ARROW_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;

const SCENE_LABELS: Record<fursanSceneKey, string> = {
  exterior: "Residence Exterior",
  gate: "Main Entrance Gate",
  lounge: "Reception Lounge",
  corridor: "Gallery Corridor",
  "tv-lounge": "Family TV Lounge",
  kitchen: "Contemporary Kitchen",
};

export default function FursanStreet() {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const pannellumViewer = useRef<PannellumViewerInstance | null>(null);

  const [webGLSupported, setWebGLSupported] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [currentScene, setCurrentScene] = useState<fursanSceneKey>("exterior");
  const [loadingScene, setLoadingScene] = useState<fursanSceneKey | null>(null);
  const [cachedUrls, setCachedUrls] = useState<Set<string>>(() => new Set());

  const [autoRotate, setAutoRotate] = useState(true);
  const [ambientActive, setAmbientActive] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentSceneRef = useRef<fursanSceneKey>("exterior");
  const autoRotateRef = useRef(autoRotate);
  const navigateToSceneRef = useRef<(target: fursanSceneKey) => void>(() => {});

  useEffect(() => {
    currentSceneRef.current = currentScene;
  }, [currentScene]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    return () => ambientSound.stop();
  }, []);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setWebGLSupported(!!gl);
    } catch {
      setWebGLSupported(false);
    }
  }, []);

  const syncCachedSet = useCallback(() => {
    const next = new Set<string>();
    (Object.keys(ilyalAlFursanScenes) as fursanSceneKey[]).forEach((k) => {
      if (panoramaCache.has(ilyalAlFursanScenes[k].image)) {
        next.add(ilyalAlFursanScenes[k].image);
      }
    });
    setCachedUrls(next);
  }, []);

  useEffect(() => {
    return panoramaCache.subscribe(syncCachedSet);
  }, [syncCachedSet]);

  const buildSceneConfig = useCallback(
    (sceneKey: fursanSceneKey): PannellumSceneConfig => {
    const scene = ilyalAlFursanScenes[sceneKey];
    return {
      type: "equirectangular",
      panorama: panoramaCache.resolveUrl(scene.image),
      pitch: 10,
      yaw: 90,
      hfov: 108,
      hotSpots: scene.hotspots.map((spot) => ({
        pitch: spot.pitch,
        yaw: spot.yaw,
        type: "custom",
        cssClass: "luxury-hotspot",
        createTooltipFunc: (hotSpotDiv: HTMLElement) => {
          hotSpotDiv.innerHTML = `
            <span class="luxury-hotspot-ring"></span>
            <span class="luxury-hotspot-core">${HOTSPOT_ARROW_SVG}</span>
            <span class="luxury-hotspot-tooltip">
              <span class="luxury-hotspot-tooltip-dot"></span>
              <span>${spot.text || ""}</span>
            </span>
          `;
        },
        clickHandlerFunc: () => {
          navigateToSceneRef.current(spot.target as fursanSceneKey);
        },
      })),
    };
  }, []);

  const navigateToScene = useCallback(
    async (targetKey: fursanSceneKey) => {
      const viewer = pannellumViewer.current;
      if (!viewer || targetKey === currentSceneRef.current) return;
      const targetScene = ilyalAlFursanScenes[targetKey];
      try {
        if (!panoramaCache.has(targetScene.image)) {
          setLoadingScene(targetKey);
          await panoramaCache.preload(targetScene.image, { priority: "high" });
        }
        viewer.addScene?.(targetKey, buildSceneConfig(targetKey));
        viewer.loadScene(targetKey, 10, 90, 108);
      } catch {
        setImageError(true);
      } finally {
        setLoadingScene(null);
      }
    },
    [buildSceneConfig]
  );

  useEffect(() => {
    navigateToSceneRef.current = navigateToScene;
  }, [navigateToScene]);

  useEffect(() => {
    if (!viewerRef.current || !webGLSupported) return;
    let disposed = false;

    const boot = async () => {
      try {
        await panoramaCache.preload(ilyalAlFursanScenes.exterior.image, {
          priority: "high",
        });
        if (disposed || !viewerRef.current) return;

        const scenes = (
          Object.keys(ilyalAlFursanScenes) as fursanSceneKey[]
        ).reduce<Record<string, PannellumSceneConfig>>((acc, key) => {
          acc[key] = buildSceneConfig(key);
          return acc;
        }, {});

        const viewer = window.pannellum.viewer(viewerRef.current, {
          default: {
            firstScene: "exterior",
            autoLoad: true,
            autoRotate: autoRotateRef.current ? -1.5 : 0,
            showControls: false,
            compass: false,
            sceneFadeDuration: 450,
            mouseZoom: true,
          },
          scenes,
        });

        pannellumViewer.current = viewer;

        viewer.on("load", () => {
          if (!disposed) {
            panoramaCache.prefetchAdjacent(
              currentSceneRef.current,
              ilyalAlFursanScenes,
              syncCachedSet
            );
          }
        });
        viewer.on("scenechange", (rawNext: string) => {
          if (disposed) return;
          const next = rawNext as fursanSceneKey;
          currentSceneRef.current = next;
          setCurrentScene(next);
          panoramaCache.prefetchAdjacent(next, ilyalAlFursanScenes, syncCachedSet);
        });
        viewer.on("error", () => {
          if (!disposed) setImageError(true);
        });
      } catch {
        if (!disposed) setImageError(true);
      }
    };

    void boot();

    return () => {
      disposed = true;
      try {
        pannellumViewer.current?.destroy();
      } catch {
        // Ignore
      }
      pannellumViewer.current = null;
    };
  }, [webGLSupported, buildSceneConfig, syncCachedSet]);

  const dockItems: DockSceneItem<fursanSceneKey>[] = useMemo(
    () =>
      (Object.keys(ilyalAlFursanScenes) as fursanSceneKey[]).map((key) => ({
        key,
        scene: ilyalAlFursanScenes[key],
        label: SCENE_LABELS[key],
        shortLabel: key.replace("-", " "),
        category: key === "exterior" || key === "gate" ? "Exterior" : "Living",
      })),
    []
  );

  if (!webGLSupported || imageError) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#0a0e17] p-6">
        <div className="glass-luxury max-w-md rounded-2xl p-7 text-center">
          <h2 className="font-display text-xl font-bold text-white">
            {!webGLSupported ? "WebGL Required" : "Panorama Assets Unavailable"}
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            {!webGLSupported
              ? "Please enable WebGL in your browser to view this 360° tour."
              : "The panorama assets for this residence could not be loaded."}
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-5 rounded-full bg-[#c9a465] px-6 py-2.5 font-display text-xs font-semibold text-[#0a0e17] cursor-pointer"
          >
            Return to Masterplan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-[#0a0e17]"
    >
      <div ref={viewerRef} className="h-full w-full" />

      <TourHeader
        sceneTitle={SCENE_LABELS[currentScene]}
        sceneCategory="Ilyal Al Fursan"
        isTransitioning={Boolean(loadingScene)}
        transitionLabel={loadingScene ? SCENE_LABELS[loadingScene] : undefined}
        autoRotate={autoRotate}
        onToggleAutoRotate={() => {
          const next = !autoRotate;
          setAutoRotate(next);
          if (next) pannellumViewer.current?.startAutoRotate?.(-1.5);
          else pannellumViewer.current?.stopAutoRotate?.();
        }}
        ambientActive={ambientActive}
        onToggleAmbient={() => setAmbientActive(ambientSound.toggle())}
        isFullscreen={isFullscreen}
        onToggleFullscreen={async () => {
          if (!containerRef.current) return;
          if (!document.fullscreenElement) {
            await containerRef.current.requestFullscreen().catch(() => {});
            setIsFullscreen(true);
          } else {
            await document.exitFullscreen().catch(() => {});
            setIsFullscreen(false);
          }
        }}
        drawerOpen={false}
        onToggleDrawer={() => navigate("/street/3d/1")}
        backTo="/"
      />

      <SceneDock
        items={dockItems}
        currentScene={currentScene}
        loadingScene={loadingScene}
        cachedUrls={cachedUrls}
        onSelectScene={(key) => void navigateToScene(key)}
      />
    </div>
  );
}
