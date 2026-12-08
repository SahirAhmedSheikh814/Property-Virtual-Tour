import type { Scene } from "./scenes";

export type fursanSceneKey = "exterior" | "gate" | "lounge" | "corridor" | "tv-lounge" | "kitchen";

export const ilyalAlFursanScenes: Record<fursanSceneKey, Scene> = {
    exterior: {
        image: "/assets/iyal-al-fursan-1/exterior.webp",
        hotspots: [
            { pitch: -5, yaw: -15, target: "gate", text: "Entrance" }
        ]
    },
    gate: {
        image: "/assets/iyal-al-fursan-1/gate.webp",
        hotspots: [
            { pitch: -5, yaw: 0, target: "lounge", text: "Lounge" },
            { pitch: -5, yaw: -70, target: "corridor", text: "Corridor" },
            { pitch: -5, yaw: 90, target: "exterior", text: "Exterior" }
        ]
    },
    lounge: {
        image: "/assets/iyal-al-fursan-1/lounge.webp",
        hotspots: [
            { pitch: -5, yaw: 170, target: "gate", text: "Gate" }
        ]
    },
    corridor: {
        image: "/assets/iyal-al-fursan-1/corridor.webp",
        hotspots: [
            { pitch: -5, yaw: 125, target: "gate", text: "Gate" },
            { pitch: -5, yaw: 220, target: "tv-lounge", text: "TV-Lounge" },
            { pitch: -5, yaw: -85, target: "kitchen", text: "Kitchen" }
        ]
    },
    "tv-lounge": {
        image: "/assets/iyal-al-fursan-1/tv-lounge.webp",
        hotspots: [
            { pitch: -5, yaw: 120, target: "corridor", text: "Corridor" }
        ]
    },
    kitchen: {
        image: "/assets/iyal-al-fursan-1/kitchen.webp",
        hotspots: [
            { pitch: -5, yaw: 130, target: "corridor", text: "Corridor" }
        ]
    },
};