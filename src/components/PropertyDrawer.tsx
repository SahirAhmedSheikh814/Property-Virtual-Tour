import { AnimatePresence, motion } from "framer-motion";
import {
  Bath,
  BedDouble,
  Calendar,
  CheckCircle2,
  Compass,
  MapPin,
  Maximize,
  Sparkles,
  X,
} from "lucide-react";
import { useState } from "react";
import BrandLogo from "./BrandLogo";
import { cn } from "@/lib/utils";
import {
  propertyProfiles,
  streetSceneMeta,
  streetScenes1,
  type StreetSceneKey1,
} from "@/data/streets-data";

interface PropertyDrawerProps {
  open: boolean;
  onClose: () => void;
  propertyIndex: string;
  currentScene: StreetSceneKey1;
  onSelectScene: (key: StreetSceneKey1) => void;
}

const FLOORPLAN_CONNECTIONS: Array<[StreetSceneKey1, StreetSceneKey1]> = [
  ["street 1", "street 2"],
  ["street 1", "street 3"],
  ["street 1", "foyer"],
  ["foyer", "living"],
  ["living", "dining"],
  ["dining", "kitchen"],
  ["foyer", "drawing"],
  ["drawing", "bedroom 1"],
  ["bedroom 1", "bathroom 1"],
  ["drawing", "bedroom 2"],
  ["bedroom 2", "bathroom 2"],
];

const PropertyDrawer = ({
  open,
  onClose,
  propertyIndex,
  currentScene,
  onSelectScene,
}: PropertyDrawerProps) => {
  const [demoRequested, setDemoRequested] = useState(false);

  const profile = propertyProfiles[propertyIndex] ?? propertyProfiles["1"];
  const roomMeta = streetSceneMeta[currentScene];

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Mobile backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] lg:hidden"
          />

          {/* Slide-over Glass Drawer */}
          <motion.aside
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="glass-luxury fixed top-3 right-3 bottom-3 z-50 flex w-[calc(100vw-1.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl will-change-transform sm:top-4 sm:right-4 sm:bottom-4"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-white/10 px-5 py-4">
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c9a465]">
                  <MapPin className="h-3 w-3" />
                  <span>{profile.subtitle}</span>
                </div>
                <h2 className="mt-1 font-display text-base font-bold text-white">
                  {profile.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/12 hover:text-white cursor-pointer"
                aria-label="Close property drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="no-scrollbar flex-1 space-y-5 overflow-y-auto px-5 py-4">
              {/* Property Key Metrics */}
              <div className="grid grid-cols-3 gap-2">
                <MetricTile icon={Maximize} label="Area" value={profile.areaSqm} />
                <MetricTile icon={BedDouble} label="Bedrooms" value={profile.bedrooms} />
                <MetricTile icon={Bath} label="Baths" value={profile.bathrooms} />
              </div>

              <p className="text-xs leading-relaxed text-slate-300">
                {profile.summary}
              </p>

              {/* Active Room Card */}
              <div className="rounded-xl border border-[#c9a465]/25 bg-[#c9a465]/8 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#e5c687]">
                    Active Space • {roomMeta.floor}
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-[#c9a465]" />
                </div>
                <h3 className="mt-1 font-display text-sm font-semibold text-white">
                  {roomMeta.label}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {roomMeta.description}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {roomMeta.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/12 bg-black/30 px-2.5 py-0.5 text-[10px] font-medium text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Architectural Floorplan / Minimap */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                    <Compass className="h-3.5 w-3.5 text-[#c9a465]" />
                    Interactive Spatial Map
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Click node to teleport
                  </span>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/12 bg-[#070a12]/90 p-2">
                  {/* Subtle blueprint grid */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  />

                  <svg
                    viewBox="0 0 100 100"
                    className="relative z-10 h-full w-full overflow-visible"
                  >
                    {/* Residence footprint outline */}
                    <rect
                      x="30"
                      y="10"
                      width="66"
                      height="82"
                      rx="4"
                      fill="rgba(255,255,255,0.02)"
                      stroke="rgba(255,255,255,0.12)"
                      strokeDasharray="2 2"
                      strokeWidth="0.6"
                    />

                    {/* Hotspot graph links */}
                    {FLOORPLAN_CONNECTIONS.map(([from, to]) => {
                      const a = streetSceneMeta[from].mapPos;
                      const b = streetSceneMeta[to].mapPos;
                      const isHighlighted =
                        from === currentScene || to === currentScene;
                      return (
                        <line
                          key={`${from}-${to}`}
                          x1={a.x}
                          y1={a.y}
                          x2={b.x}
                          y2={b.y}
                          stroke={
                            isHighlighted
                              ? "rgba(201,164,101,0.75)"
                              : "rgba(255,255,255,0.18)"
                          }
                          strokeWidth={isHighlighted ? "1.1" : "0.6"}
                        />
                      );
                    })}

                    {/* Clickable Room Nodes */}
                    {(Object.keys(streetScenes1) as StreetSceneKey1[]).map(
                      (key) => {
                        const meta = streetSceneMeta[key];
                        const isActive = key === currentScene;
                        return (
                          <g
                            key={key}
                            onClick={() => onSelectScene(key)}
                            className="cursor-pointer group"
                          >
                            {isActive && (
                              <circle
                                cx={meta.mapPos.x}
                                cy={meta.mapPos.y}
                                r="5.5"
                                fill="rgba(201,164,101,0.28)"
                              />
                            )}
                            <circle
                              cx={meta.mapPos.x}
                              cy={meta.mapPos.y}
                              r={isActive ? "3.2" : "2.3"}
                              fill={isActive ? "#c9a465" : "#1e293b"}
                              stroke={isActive ? "#ffffff" : "#c9a465"}
                              strokeWidth={isActive ? "0.9" : "0.6"}
                            />
                            <text
                              x={meta.mapPos.x}
                              y={meta.mapPos.y - 4.2}
                              textAnchor="middle"
                              fill={isActive ? "#f5deb3" : "#94a3b8"}
                              fontSize="3.4"
                              fontWeight={isActive ? "700" : "500"}
                            >
                              {meta.shortLabel}
                            </text>
                          </g>
                        );
                      }
                    )}
                  </svg>
                </div>
              </div>
            </div>

            {/* Footer: Powered by Pen Technologies + Book a Demo CTA */}
            <div className="border-t border-white/10 bg-black/25 px-5 py-4 space-y-3">
              <button
                type="button"
                onClick={() => setDemoRequested(true)}
                className={cn(
                  "flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-display text-xs font-semibold transition-all cursor-pointer",
                  demoRequested
                    ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                    : "bg-gradient-to-r from-[#c9a465] to-[#e2c284] text-[#0a0e17] shadow-[0_8px_24px_rgba(201,164,101,0.28)] hover:brightness-105"
                )}
              >
                {demoRequested ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Demo Request Registered</span>
                  </>
                ) : (
                  <>
                    <Calendar className="h-4 w-4" />
                    <span>Book a Private Demo</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-between pt-0.5">
                <span className="text-[10px] uppercase tracking-[0.14em] text-slate-400">
                  Powered by
                </span>
                <BrandLogo size="sm" showText={true} />
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

const MetricTile = ({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Maximize;
  label: string;
  value: string;
}) => (
  <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-center">
    <Icon className="mx-auto h-3.5 w-3.5 text-[#c9a465]" />
    <div className="mt-1 font-display text-xs font-semibold text-white">
      {value}
    </div>
    <div className="text-[10px] text-slate-400">{label}</div>
  </div>
);

export default PropertyDrawer;
