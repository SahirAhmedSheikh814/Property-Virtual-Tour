import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "pannellum/build/pannellum.js";
import "pannellum/build/pannellum.css";
import { useParams } from "react-router-dom";
import {
  streetSceneMeta,
  streetScenes1,
  type StreetSceneKey1,
} from "@/data/streets-data";
import { panoramaCache } from "@/lib/panorama-cache";
import { ambientSound } from "@/lib/ambient-audio";
import TourHeader from "@/components/TourHeader";
import SceneDock, { type DockSceneItem } from "@/components/SceneDock";
import PropertyDrawer from "@/components/PropertyDrawer";
import { AnimatePresence, motion } from "framer-motion";
import { PEN_TECH_LOGO_URL } from "@/components/BrandLogo";
import type {
  PannellumSceneConfig,
  PannellumViewerInstance,
} from "@/types/pannellum";

const HOTSPOT_ARROW_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;

function getInitialScene(index?: string): StreetSceneKey1 {
  if (index === "2") return "street 2";
  if (index === "3") return "street 3";
  return "street 1";
}

export default function Street1() {
  const { index } = useParams();
  const initialScene = useMemo(() => getInitialScene(index), [index]);

  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const pannellumViewer = useRef<PannellumViewerInstance | null>(null);

  const [webGLSupported, setWebGLSupported] = useState(true);
  const [viewerReady, setViewerReady] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [currentScene, setCurrentScene] = useState<StreetSceneKey1>(initialScene);
  const [loadingScene, setLoadingScene] = useState<StreetSceneKey1 | null>(null);
  const [cachedUrls, setCachedUrls] = useState<Set<string>>(() => new Set());

  const [autoRotate, setAutoRotate] = useState(true);
  const [gyroSupported, setGyroSupported] = useState(false);
  const [gyroActive, setGyroActive] = useState(false);
  const [ambientActive, setAmbientActive] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const currentSceneRef = useRef<StreetSceneKey1>(initialScene);
  const autoRotateRef = useRef(autoRotate);
  const isTransitioningRef = useRef(false);
  const navigateToSceneRef = useRef<
    (target: StreetSceneKey1, originSpot?: { pitch: number; yaw: number }) => void
  >(() => {});

  useEffect(() => {
    currentSceneRef.current = currentScene;
  }, [currentScene]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  // Sync cached URL set for subtle dock readiness dots
  const syncCachedSet = useCallback(() => {
    const next = new Set<string>();
    (Object.keys(streetScenes1) as StreetSceneKey1[]).forEach((key) => {
      if (panoramaCache.has(streetScenes1[key].image)) {
        next.add(streetScenes1[key].image);
      }
    });
    setCachedUrls(next);
  }, []);

  useEffect(() => {
    syncCachedSet();
    return panoramaCache.subscribe(syncCachedSet);
  }, [syncCachedSet]);

  // Stop ambient audio when leaving the tour route
  useEffect(() => {
    return () => {
      ambientSound.stop();
    };
  }, []);

  // Check WebGL support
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

  // Track browser fullscreen state
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      window.setTimeout(() => {
        pannellumViewer.current?.resize?.();
      }, 120);
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  // Helper to build a single Pannellum scene config using cached blob URL if available
  const buildSceneConfig = useCallback(
    (sceneKey: StreetSceneKey1): PannellumSceneConfig => {
    const scene = streetScenes1[sceneKey];
    return {
      type: "equirectangular",
      panorama: panoramaCache.resolveUrl(scene.image),
      pitch: 8,
      yaw: 90,
      hfov: 108,
      minHfov: 55,
      maxHfov: 120,
      hotSpots: scene.hotspots.map((spot) => ({
        pitch: spot.pitch,
        yaw: spot.yaw,
        type: "custom",
        cssClass: "luxury-hotspot",
        createTooltipFunc: (hotSpotDiv: HTMLElement) => {
          hotSpotDiv.setAttribute("role", "button");
          hotSpotDiv.setAttribute("tabindex", "0");
          hotSpotDiv.setAttribute("aria-label", `Go to ${spot.text}`);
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
          navigateToSceneRef.current(spot.target as StreetSceneKey1, {
            pitch: spot.pitch,
            yaw: spot.yaw,
          });
        },
      })),
    };
  }, []);

  // Non-blocking smooth transition with async decode & LRU cache
  const navigateToScene = useCallback(
    async (
      targetKey: StreetSceneKey1,
      originSpot?: { pitch: number; yaw: number }
    ) => {
      const viewer = pannellumViewer.current;
      if (!viewer || targetKey === currentSceneRef.current) return;
      if (isTransitioningRef.current) return;

      isTransitioningRef.current = true;
      const targetScene = streetScenes1[targetKey];

      try {
        // Keep current scene interactive while loading uncached scene
        if (!panoramaCache.has(targetScene.image)) {
          setLoadingScene(targetKey);
          await panoramaCache.preload(targetScene.image, { priority: "high" });
        }

        // Subtle forward-motion camera glide toward doorway before crossfade
        if (originSpot && typeof viewer.lookAt === "function") {
          const currentHfov =
            typeof viewer.getHfov === "function" ? viewer.getHfov() : 108;
          viewer.lookAt(
            originSpot.pitch,
            originSpot.yaw,
            Math.max(68, currentHfov - 16),
            200
          );
          await new Promise((r) => window.setTimeout(r, 170));
        }

        // Inject cached blob: URL right before loading so Pannellum reads from RAM (<5ms)
        if (typeof viewer.addScene === "function") {
          viewer.addScene(targetKey, buildSceneConfig(targetKey));
        }

        viewer.loadScene(targetKey, 8, 90, 108);
      } catch (err) {
        console.error("Failed to transition to scene:", targetKey, err);
        setImageError(true);
      } finally {
        setLoadingScene(null);
        isTransitioningRef.current = false;
      }
    },
    [buildSceneConfig]
  );

  useEffect(() => {
    navigateToSceneRef.current = navigateToScene;
  }, [navigateToScene]);

  // Initialize persistent Pannellum viewer once after initial panorama decodes
  useEffect(() => {
    if (!viewerRef.current || !webGLSupported) return;

    let disposed = false;

    const bootViewer = async () => {
      try {
        const firstImage = streetScenes1[initialScene].image;
        await panoramaCache.preload(firstImage, { priority: "high" });
        if (disposed || !viewerRef.current) return;

        const scenesConfig = (
          Object.keys(streetScenes1) as StreetSceneKey1[]
        ).reduce<Record<string, PannellumSceneConfig>>((acc, key) => {
          acc[key] = buildSceneConfig(key);
          return acc;
        }, {});

        const viewer = window.pannellum.viewer(viewerRef.current, {
          default: {
            firstScene: initialScene,
            autoLoad: true,
            autoRotate: autoRotateRef.current ? -1.5 : 0,
            showControls: false,
            compass: false,
            sceneFadeDuration: 450,
            mouseZoom: true,
            showFullscreenCtrl: false,
            showVRCtrl: false,
            keyboardZoom: false,
          },
          scenes: scenesConfig,
        });

        pannellumViewer.current = viewer;

        if (typeof viewer.isOrientationSupported === "function") {
          setGyroSupported(Boolean(viewer.isOrientationSupported()));
        }

        const handleLoad = () => {
          if (disposed) return;
          setViewerReady(true);
          if (!autoRotateRef.current && typeof viewer.stopAutoRotate === "function") {
            viewer.stopAutoRotate();
          }
          // Smart adjacent prefetching from active scene
          panoramaCache.prefetchAdjacent(
            currentSceneRef.current,
            streetScenes1,
            syncCachedSet
          );
        };

        const handleSceneChange = (rawScene: string) => {
          if (disposed) return;
          const newScene = rawScene as StreetSceneKey1;
          currentSceneRef.current = newScene;
          setCurrentScene(newScene);
          panoramaCache.prefetchAdjacent(newScene, streetScenes1, syncCachedSet);
        };

        const handleError = (err: string) => {
          console.error("Pannellum error:", err);
          if (!disposed) setImageError(true);
        };

        viewer.on("load", handleLoad);
        viewer.on("scenechange", handleSceneChange);
        viewer.on("error", handleError);
      } catch (err) {
        console.error("Viewer initialization failed:", err);
        if (!disposed) setImageError(true);
      }
    };

    void bootViewer();

    return () => {
      disposed = true;
      if (pannellumViewer.current) {
        try {
          pannellumViewer.current.destroy();
        } catch {
          // Ignore destroy cleanup errors
        }
        pannellumViewer.current = null;
      }
    };
  }, [webGLSupported, initialScene, buildSceneConfig, syncCachedSet]);

  // Quick action handlers
  const handleToggleAutoRotate = () => {
    const viewer = pannellumViewer.current;
    const next = !autoRotate;
    setAutoRotate(next);
    if (viewer) {
      if (next) {
        viewer.startAutoRotate?.(-1.5);
      } else {
        viewer.stopAutoRotate?.();
      }
    }
  };

  const handleToggleGyro = () => {
    const viewer = pannellumViewer.current;
    if (!viewer) return;
    if (gyroActive) {
      viewer.stopOrientation?.();
      setGyroActive(false);
    } else {
      viewer.startOrientation?.();
      setGyroActive(true);
    }
  };

  const handleToggleAmbient = () => {
    const active = ambientSound.toggle();
    setAmbientActive(active);
  };

  const handleToggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      pannellumViewer.current?.toggleFullscreen?.();
    }
  };

  const dockItems: DockSceneItem<StreetSceneKey1>[] = useMemo(
    () =>
      (Object.keys(streetScenes1) as StreetSceneKey1[]).map((key) => ({
        key,
        scene: streetScenes1[key],
        label: streetSceneMeta[key].label,
        shortLabel: streetSceneMeta[key].shortLabel,
        category: streetSceneMeta[key].category,
      })),
    []
  );

  if (!webGLSupported) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#0a0e17] p-6">
        <div className="glass-luxury max-w-md rounded-2xl p-7 text-center">
          <h2 className="font-display text-2xl font-bold text-white">
            WebGL Required
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Enable hardware acceleration or use a modern WebGL-capable browser
            to explore the Pen Technologies 360° Virtual Tour.
          </p>
        </div>
      </div>
    );
  }

  if (imageError) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#0a0e17] p-6">
        <div className="glass-luxury max-w-md rounded-2xl p-7 text-center">
          <h2 className="font-display text-xl font-bold text-white">
            Unable to Load Panorama
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Please verify your connection and retry loading this 360° space.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-full bg-[#c9a465] px-6 py-2.5 font-display text-xs font-semibold text-[#0a0e17] cursor-pointer"
          >
            Retry Tour
          </button>
        </div>
      </div>
    );
  }

  const activeMeta = streetSceneMeta[currentScene];
  const loadingMeta = loadingScene ? streetSceneMeta[loadingScene] : null;

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-[#0a0e17]"
    >
      {/* 360° WebGL Canvas */}
      <div ref={viewerRef} className="h-full w-full" />

      {/* Initial Luxury Scene Reveal Overlay (dissolves once WebGL first frame is ready) */}
      <AnimatePresence>
        {!viewerReady && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0e17]"
          >
            <div className="relative h-20 w-20 overflow-hidden rounded-full bg-white ring-2 ring-[#c9a465]/60 shadow-[0_0_40px_rgba(201,164,101,0.3)]">
              <img
                src={PEN_TECH_LOGO_URL}
                alt="Pen Technologies"
                className="h-full w-full object-cover scale-[1.03]"
              />
            </div>
            <p className="mt-4 font-display text-sm font-semibold tracking-wide text-white">
              Entering {activeMeta.label}…
            </p>
            <div className="mt-3 h-1 w-44 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full w-1/2 rounded-full bg-[#c9a465]"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Top Header Pill */}
      <TourHeader
        sceneTitle={activeMeta.label}
        sceneCategory={activeMeta.category}
        isTransitioning={Boolean(loadingScene)}
        transitionLabel={loadingMeta?.label}
        autoRotate={autoRotate}
        onToggleAutoRotate={handleToggleAutoRotate}
        gyroSupported={gyroSupported}
        gyroActive={gyroActive}
        onToggleGyro={handleToggleGyro}
        ambientActive={ambientActive}
        onToggleAmbient={handleToggleAmbient}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        drawerOpen={drawerOpen}
        onToggleDrawer={() => setDrawerOpen((prev) => !prev)}
        backTo="/town"
      />

      {/* Bottom Floating Scene Dock */}
      <SceneDock
        items={dockItems}
        currentScene={currentScene}
        loadingScene={loadingScene}
        cachedUrls={cachedUrls}
        onSelectScene={(key) => void navigateToScene(key)}
      />

      {/* Collapsible Side Drawer (Property Details & Interactive Floorplan) */}
      <PropertyDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        propertyIndex={index || "1"}
        currentScene={currentScene}
        onSelectScene={(key) => {
          void navigateToScene(key);
        }}
      />
    </div>
  );
}
