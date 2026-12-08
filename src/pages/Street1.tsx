import { useEffect, useRef, useState } from "react";
import "pannellum/build/pannellum.js";
import "pannellum/build/pannellum.css";
import { type StreetSceneKey1 } from "@/data/streets-data";
import { useParams } from "react-router-dom";
import { streetScenes1 } from "@/data/streets-data";
import Header from "@/components/header";

export default function Street1() {
  const { index } = useParams();
  const viewerRef = useRef<HTMLDivElement>(null);
  const pannellumViewer = useRef<any>(null);
  const [webGLSupported, setWebGLSupported] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [currentScene, setCurrentScene] = useState<StreetSceneKey1>(
    index
      ? index == "1"
        ? `street 1`
        : index == "2"
        ? `street 2`
        : index == "3"
        ? `street 3`
        : `street 1`
      : "street 1"
  );
  const [preloadErrors, setPreloadErrors] = useState<Record<string, boolean>>({});

  // Check WebGL support
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setWebGLSupported(!!gl);
    } catch (e) {
      setWebGLSupported(false);
    }
  }, []);

  // Preload all images on mount to cache them in browser
  useEffect(() => {
    const scenes = Object.values(streetScenes1);
    const errors: Record<string, boolean> = {};
    let loadedCount = 0;

    scenes.forEach((scene) => {
      const img = new Image();
      img.onload = () => {
        loadedCount++;
        if (loadedCount === scenes.length && Object.keys(errors).length > 0) {
          setPreloadErrors(errors);
        }
      };
      img.onerror = () => {
        errors[scene.image] = true;
        loadedCount++;
        if (loadedCount === scenes.length) {
          setPreloadErrors(errors);
        }
      };
      img.src = scene.image;
    });
  }, []);

  // Initialize viewer once with multi-scene configuration
  useEffect(() => {
    if (!viewerRef.current || !webGLSupported) return;

    // Prepare multi-scene config
    const config = {
      default: {
        firstScene: currentScene,
        autoLoad: true,
        autoRotate: -2,
        showControls: true,
        compass: false,
        sceneFadeDuration: 800,
        mouseZoom: true,
        showFullscreenCtrl: true,
        showVRCtrl: true, // ⚡ this enables the VR headset button
        keyboardZoom: false,
      },
      scenes: Object.entries(streetScenes1).reduce((acc, [key, scene]) => {
        acc[key] = {
          type: "equirectangular",
          panorama: scene.image,
          pitch: 10,
          yaw: 90,
          hfov: 110,
          hotSpots: scene.hotspots.map((spot) => ({
            pitch: spot.pitch,
            yaw: spot.yaw,
            type: "custom",
            cssClass: "custom-hotspot",
            createTooltipFunc: (hotSpotDiv: any) => {
              hotSpotDiv.classList.add("hotspot-wrapper");
              hotSpotDiv.innerHTML = `
                <div class="hotspot-dot"></div>
                <div class="hotspot-label">${spot.text || ""}</div>
              `;
            },
            clickHandlerFunc: () => {
              if (pannellumViewer.current) {
                pannellumViewer.current.loadScene(spot.target);
              }
            },
          })),
        };
        return acc;
      }, {} as Record<string, any>),
    };

    try {
      pannellumViewer.current = window.pannellum.viewer(
        viewerRef.current,
        config
      );

      // Listen for scene changes to update state
      const handleSceneChange = (newScene: StreetSceneKey1) => {
        setCurrentScene(newScene);
      };

      pannellumViewer.current.on("scenechange", handleSceneChange);

      // Error handling
      pannellumViewer.current.on("error", (err: string) => {
        console.error("Pannellum error:", err);
        setImageError(true);
      });

      // Cleanup
      const currentViewer = pannellumViewer.current;
      return () => {
        if (currentViewer) {
          currentViewer.off("scenechange", handleSceneChange);
          currentViewer.destroy();
        }
      };
    } catch (error) {
      console.error("Error creating viewer:", error);
      setImageError(true);
    }
  }, [webGLSupported]); // Only re-init if WebGL support changes (which it won't)

  // Handle scene switching via thumbnails (since viewer is now multi-scene)
  const handleThumbnailClick = (sceneKey: StreetSceneKey1) => {
    if (pannellumViewer.current) {
      pannellumViewer.current.loadScene(sceneKey);
    }
  };

  if (!webGLSupported) {
    return (
      <div className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
        <div className="text-white text-center p-8 max-w-2xl">
          <h2 className="text-3xl mb-4 font-bold">WebGL Not Supported</h2>
          <p className="text-lg mb-6">
            Your browser doesn't support WebGL which is required for the
            panorama viewer.
          </p>
          <div className="bg-white/10 p-6 rounded-lg">
            <h3 className="text-xl mb-3">Please try:</h3>
            <ul className="list-disc text-left space-y-2 pl-6">
              <li>Updating your browser to the latest version</li>
              <li>Enabling hardware acceleration in your browser settings</li>
              <li>Using a modern browser like Chrome, Firefox, or Edge</li>
              <li>Checking if your graphics drivers are up to date</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (imageError || Object.keys(preloadErrors).length > 0) {
    return (
      <div className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
        <div className="text-white text-center p-8">
          <h2 className="text-3xl mb-4 font-bold">Failed to Load Panorama</h2>
          <p className="text-lg mb-4">
            {imageError
              ? "The panorama image could not be loaded."
              : "Some images failed to preload."}
          </p>
          <button
            onClick={() => {
              setImageError(false);
              setPreloadErrors({});
              // Force re-init by changing a key or reloading
              window.location.reload();
            }}
            className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <Header />
      {/* VR Viewer */}
      <div ref={viewerRef} className="w-full h-full" />
      {/* Thumbnails - Assume you add a 'thumbnail' field to streetScenes1 data for smaller images (e.g., 200x100 resized versions).
          If not, generate them server-side or use a thumbnail service. For now, using full image with loading="lazy" as fallback, but recommend thumbnails. */}
      <div className="absolute bottom-2 w-full flex md:justify-center gap-3 bg-black/40 backdrop-blur-md p-3 rounded-xl overflow-x-auto ">
        {Object.keys(streetScenes1).map((key) => {
          const sceneKey = key as StreetSceneKey1;
          return (
            <img
              key={sceneKey}
              src={
                streetScenes1[sceneKey].thumbnail || // Add this field to data
                streetScenes1[sceneKey].image
              }
              onClick={() => handleThumbnailClick(sceneKey)}
              className={`w-20 h-14 object-cover rounded-md cursor-pointer transition-all duration-300
                ${
                  sceneKey === currentScene
                    ? "ring-4 ring-primary scale-105"
                    : "ring-2 ring-white hover:scale-105"
                }`}
              alt={sceneKey}
              loading="lazy" // Lazy load thumbnails
              onError={(e) => {
                e.currentTarget.src = "/fallback-image.jpg";
              }}
            />
          );
        })}
      </div>
      {/* Scene indicator */}
      <div className="absolute top-2 left-1/2 transform -translate-x-1/2 z-20 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm">
        Current Scene: {currentScene.toUpperCase()}
      </div>
      {/* Hotspot Styles */}
      <style>
        {`
          .hotspot-wrapper {
            display: flex;
            flex-direction: column;
            align-items: center;
            cursor: pointer;
            transform: translate(-50%, -50%);
            pointer-events: auto;
            z-index: 10;
          }
          .hotspot-dot {
            width: 28px;
            height: 28px;
            background: var(--primary);
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 4px 12px rgba(0,0,0,0.4);
            animation: pulse 2s infinite;
            transition: transform 0.2s;
          }
          .hotspot-dot:hover {
            transform: scale(1.2);
          }
          .hotspot-label {
            margin-top: 6px;
            padding: 4px 8px;
            background: rgba(0,0,0,0.8);
            color: white;
            font-size: 12px;
            border-radius: 6px;
            white-space: nowrap;
            backdrop-filter: blur(4px);
            border: 1px solid rgba(255,255,255,0.2);
            pointer-events: none;
          }
          @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(255, 115, 0, 0.7); } /* Replace with your actual primary RGB values */
            70% { box-shadow: 0 0 0 15px rgba(255, 115, 0, 0); }
            100% { box-shadow: 0 0 0 0 rgba(255, 115, 0, 0); }
          }
          /* Move pannellum default controls */
          .pnlm-controls-container {
            top: 45px !important;
          }
          /* Optional: make them slightly glassy */
          .pnlm-controls-container button {
            background: rgba(0,0,0,0.6) !important;
            backdrop-filter: blur(6px);
            border-radius: 8px !important;
          }
        `}
      </style>
    </div>
  );
}