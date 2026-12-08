import { useEffect, useRef, useState } from "react";
import "pannellum/build/pannellum.js";
import "pannellum/build/pannellum.css";
import { ilyalAlFursanScenes, type fursanSceneKey } from "@/data/ilyal-al-fursan";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function FursanStreet() {
    const navigate = useNavigate()
    const viewerRef = useRef<HTMLDivElement>(null);
    const pannellumViewer = useRef<any>(null);
    const [webGLSupported, setWebGLSupported] = useState(true);
    const [imageError, setImageError] = useState(false);

    const [currentScene, setCurrentScene] =
        useState<fursanSceneKey>("exterior");

    const scene = ilyalAlFursanScenes[currentScene];

    // Check WebGL support
    useEffect(() => {
        try {
            const canvas = document.createElement('canvas');
            const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
            setWebGLSupported(!!gl);
        } catch (e) {
            setWebGLSupported(false);
        }
    }, []);

    // Initialize viewer
    useEffect(() => {
        if (!viewerRef.current || !webGLSupported) return;

        // Destroy old viewer before creating new one
        if (pannellumViewer.current) {
            pannellumViewer.current.destroy();
        }

        // Preload image to ensure it exists
        const img = new Image();
        img.onload = () => {
            if (!viewerRef.current) return;

            try {
                setImageError(false);
                pannellumViewer.current = window.pannellum.viewer(viewerRef.current, {
                    type: "equirectangular",
                    panorama: scene.image,
                    autoLoad: true,
                    autoRotate: -2,
                    showControls: true,
                    pitch: 10,
                    yaw: 90,
                    hfov: 110,
                    compass: false,
                    sceneFadeDuration: 800,
                    mouseZoom: true,

                    // Add hotspots inside the scene configuration
                    hotspots: scene.hotspots.map((spot) => ({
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
                            setCurrentScene(spot.target as fursanSceneKey);
                        },
                    })),
                });

                // Alternative approach: Add hotspots after scene loads
                const handleSceneLoad = () => {
                    if (pannellumViewer.current) {
                        scene.hotspots.forEach((spot) => {
                            try {
                                pannellumViewer.current.addHotSpot({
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
                                        setCurrentScene(spot.target as fursanSceneKey);
                                    },
                                });
                            } catch (error) {
                                console.error("Error adding hotspot:", error);
                            }
                        });
                    }
                };

                // Try both methods - first via hotspots array, then try adding individually after load
                pannellumViewer.current.on('load', handleSceneLoad);

                // Cleanup function for this specific viewer instance
                const currentViewer = pannellumViewer.current;
                return () => {
                    if (currentViewer) {
                        currentViewer.off('load', handleSceneLoad);
                    }
                };
            } catch (error) {
                console.error("Error creating viewer:", error);
                setImageError(true);
            }
        };

        img.onerror = () => {
            console.error("Failed to load image:", scene.image);
            setImageError(true);
        };

        img.src = scene.image;

        return () => {
            if (pannellumViewer.current) {
                pannellumViewer.current.destroy();
                pannellumViewer.current = null;
            }
        };
    }, [currentScene, webGLSupported]);

    if (!webGLSupported) {
        return (
            <div className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
                <div className="text-white text-center p-8 max-w-2xl">
                    <h2 className="text-3xl mb-4 font-bold">WebGL Not Supported</h2>
                    <p className="text-lg mb-6">Your browser doesn't support WebGL which is required for the panorama viewer.</p>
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

    if (imageError) {
        return (
            <div className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
                <div className="text-white text-center p-8">
                    <h2 className="text-3xl mb-4 font-bold">Failed to Load Panorama</h2>
                    <p className="text-lg mb-4">The panorama image could not be loaded.</p>
                    <button
                        onClick={() => {
                            setImageError(false);
                            setCurrentScene(currentScene); // Retry loading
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
            {/* 🔹 VR Viewer - Add key to force re-render on scene change */}
            <div key={currentScene} ref={viewerRef} className="w-full h-full" />

            {/* 🔹 Thumbnails */}
            <div className="absolute bottom-4 w-full flex justify-center gap-3 bg-black/40 backdrop-blur-md p-3 rounded-xl">
                {Object.keys(ilyalAlFursanScenes).map((key) => {
                    const sceneKey = key as fursanSceneKey;

                    return (
                        // <ReusableTooltip key={sceneKey} msg={sceneKey.toUpperCase()}>
                        <img
                            src={ilyalAlFursanScenes[sceneKey].image}
                            onClick={() => setCurrentScene(sceneKey)}
                            className={`w-20 h-14 object-cover rounded-md cursor-pointer transition-all duration-300 
                                    ${sceneKey === currentScene
                                    ? "ring-4 ring-primary scale-105"
                                    : "ring-2 ring-white hover:scale-105"
                                }`}
                            alt={sceneKey}
                            onError={(e) => {
                                // Fallback for thumbnail images
                                e.currentTarget.src = '/fallback-image.jpg';
                            }}
                        />
                        //</ReusableTooltip>
                    );
                })}
            </div>

            {/* Scene indicator */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
                <span className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-lg text-white ">Current Scene: {currentScene.toUpperCase()}</span>

                <Button onClick={() => navigate('/iyal-al-fursan')} className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-lg text-white ">Back <ChevronRight /></Button>
            </div>

            {/* 🔹 Hotspot Styles */}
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

                `}
            </style>
        </div>
    );
}