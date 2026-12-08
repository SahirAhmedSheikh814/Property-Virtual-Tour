import type { fursanSceneKey } from "./ilyal-al-fursan";
import type { StreetSceneKey1 } from "./streets-data";

export type SceneKey = "livingArea" | "diningArea" | "bath";

export interface Scene {
    image: string;
    thumbnail?: string;
    hotspots: {
        pitch: number;
        yaw: number;
        target: SceneKey | fursanSceneKey | StreetSceneKey1;
        text: string;
    }[];
}
export const scenes: Record<SceneKey, Scene> = {
    livingArea: {
        image: "/assets/Living Area.jpeg",
        hotspots: [
            { pitch: -5, yaw: 180, target: "diningArea", text: "Go to Dining Area" }
        ]
    },
    diningArea: {
        image: "/assets/Dining Area.jpeg",
        hotspots: [
            { pitch: -5, yaw: 120, target: "livingArea", text: "Back to Living Area" },
            { pitch: 5, yaw: -20, target: "bath", text: "Go to Bath" }
        ]
    },
    bath: {
        image: "/assets/Bath.jpeg",
        hotspots: [
            { pitch: 3, yaw: -10, target: "diningArea", text: "Return Dining Area" }
        ]
    }
};