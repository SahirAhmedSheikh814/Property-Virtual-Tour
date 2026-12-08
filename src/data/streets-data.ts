import type { Scene } from "./scenes";

export type StreetSceneKey1 =
  | "street 1"
  | "street 2"
  | "street 3"
  | "foyer"
  | "living"
  | "dining"
  | "kitchen"
  | "drawing"
  | "bedroom 1"
  | "bathroom 1"
  | "bedroom 2"
  | "bathroom 2";

export const streetScenes1: Record<StreetSceneKey1, Scene> = {
  "street 1": {
    image: "/assets/city/compressed/3-Street View 1.jpg",
    thumbnail: "/assets/city/thumbnails/3-Street View 1.webp",
    hotspots: [
      { pitch: -5, yaw: 0, target: "street 2", text: "Street 2" },
      { pitch: -5, yaw: 180, target: "street 3", text: "Street 3" },
      { pitch: -10, yaw: -80, target: "foyer", text: "Entrance" },
    ]
  },
  "street 2": {
    image: "/assets/city/compressed/4-Street View 2.jpg",
    thumbnail: "/assets/city/thumbnails/4-Street View 2.webp",
    hotspots: [
      { pitch: -5, yaw: -180, target: "street 1", text: "Street 1" },
      { pitch: -15, yaw: 70, target: "foyer", text: "Entrance" }
    ]
  },
  "street 3": {
    image: "/assets/city/compressed/5-Street View 3.jpg",
    thumbnail: "/assets/city/thumbnails/5-Street View 3.webp",
    hotspots: [
      { pitch: -5, yaw: 0, target: "street 1", text: "Street 1" },
      { pitch: -10, yaw: -100, target: "foyer", text: "Entrance" }
    ]
  },

  foyer: {
    image: "/assets/city/compressed/6-foyer.jpg",
    thumbnail: "/assets/city/thumbnails/6-foyer.webp",
    hotspots: [
      { pitch: -2, yaw: 180, target: "living", text: "Living Room" },
      { pitch: -5, yaw: 120, target: "street 1", text: "Exit" },
      { pitch: -2, yaw: 30, target: "drawing", text: "Drawing Room" },
    ]
  },

  living: {
    image: "/assets/city/compressed/7-living.jpg",
    thumbnail: "/assets/city/thumbnails/7-living.webp",
    hotspots: [
      { pitch: -3, yaw: -90, target: "foyer", text: "Back to Foyer" },
      { pitch: -5, yaw: 180, target: "dining", text: "Dining" },
    ]
  },

  dining: {
    image: "/assets/city/compressed/8-dining.jpg",
    thumbnail: "/assets/city/thumbnails/8-dining.webp",
    hotspots: [
      { pitch: -3, yaw: 140, target: "living", text: "Back to Living" },
      { pitch: -5, yaw: -20, target: "kitchen", text: "Kitchen" }
    ]
  },

  kitchen: {
    image: "/assets/city/compressed/9-kitchen.jpg",
    thumbnail: "/assets/city/thumbnails/9-kitchen.webp",
    hotspots: [
      { pitch: -3, yaw: -90, target: "dining", text: "Back to Dining" }
    ]
  },

  drawing: {
    image: "/assets/city/compressed/10-drawing.jpg",
    thumbnail: "/assets/city/thumbnails/10-drawing.webp",
    hotspots: [
      { pitch: -3, yaw: 130, target: "foyer", text: "Back to Foyer" },
      { pitch: -3, yaw: 190, target: "bedroom 1", text: "Bedroom 1" },
      { pitch: -3, yaw: 195, target: "bedroom 2", text: "Bedroom 2" },
    ]
  },

  "bedroom 1": {
    image: "/assets/city/compressed/11-bed.jpg",
    thumbnail: "/assets/city/thumbnails/11-bed.webp",
    hotspots: [
      { pitch: -4, yaw: -40, target: "drawing", text: "Back to Drawing" },
      { pitch: -2, yaw: 240, target: "bathroom 1", text: "Bathroom" }
    ]
  },

  "bathroom 1": {
    image: "/assets/city/compressed/12-bath.jpg",
    thumbnail: "/assets/city/thumbnails/12-bath.webp",
    hotspots: [
      { pitch: -3, yaw: -10, target: "bedroom 1", text: "Back to Bedroom" }
    ]
  },

  "bedroom 2": {
    image: "/assets/city/compressed/13-bed.jpg",
    thumbnail: "/assets/city/thumbnails/13-bed.webp",
    hotspots: [
      { pitch: -2, yaw: 170, target: "bathroom 2", text: "Bathroom" },
      { pitch: -4, yaw: 30, target: "drawing", text: "Back to Drawing" },
    ]
  },

  "bathroom 2": {
    image: "/assets/city/compressed/14-bath.jpg",
    thumbnail: "/assets/city/thumbnails/14-bath.webp",
    hotspots: [
      { pitch: -3, yaw: -90, target: "bedroom 2", text: "Back to Bedroom" }
    ]
  }
};