export interface PannellumHotSpot {
  pitch: number;
  yaw: number;
  type: string;
  cssClass?: string;
  createTooltipFunc?: (hotSpotDiv: HTMLElement) => void;
  clickHandlerFunc?: () => void;
}

export interface PannellumSceneConfig {
  type: "equirectangular" | "cubemap" | "multires";
  panorama: string;
  pitch?: number;
  yaw?: number;
  hfov?: number;
  minHfov?: number;
  maxHfov?: number;
  hotSpots?: PannellumHotSpot[];
}

export interface PannellumConfig {
  default: {
    firstScene?: string;
    autoLoad?: boolean;
    autoRotate?: number;
    showControls?: boolean;
    compass?: boolean;
    sceneFadeDuration?: number;
    mouseZoom?: boolean;
    showFullscreenCtrl?: boolean;
    showVRCtrl?: boolean;
    keyboardZoom?: boolean;
  };
  scenes: Record<string, PannellumSceneConfig>;
}

export interface PannellumViewerInstance {
  loadScene: (
    sceneId: string,
    pitch?: number | "same",
    yaw?: number | "same" | "sameAzimuth",
    hfov?: number | "same"
  ) => void;
  addScene: (sceneId: string, config: PannellumSceneConfig) => void;
  lookAt: (pitch?: number, yaw?: number, hfov?: number, animated?: number | boolean) => void;
  getHfov: () => number;
  startAutoRotate: (speed?: number) => void;
  stopAutoRotate: () => void;
  isOrientationSupported: () => boolean;
  startOrientation: () => void;
  stopOrientation: () => void;
  toggleFullscreen: () => void;
  resize: () => void;
  destroy: () => void;
  on: (event: string, listener: (...args: string[]) => void) => void;
  off: (event: string, listener: (...args: string[]) => void) => void;
}

declare global {
  interface Window {
    pannellum: {
      viewer: (
        container: HTMLElement,
        config: PannellumConfig
      ) => PannellumViewerInstance;
    };
  }
}

export {};
