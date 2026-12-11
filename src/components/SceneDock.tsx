import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp, Loader2 } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { Scene } from "@/data/scenes";
import type { SceneCategory } from "@/data/streets-data";

export interface DockSceneItem<K extends string = string> {
  key: K;
  scene: Scene;
  label: string;
  shortLabel: string;
  category: SceneCategory;
}

interface SceneDockProps<K extends string> {
  items: DockSceneItem<K>[];
  currentScene: K;
  loadingScene: K | null;
  cachedUrls: Set<string>;
  onSelectScene: (key: K) => void;
}

const CATEGORIES: Array<"All" | SceneCategory> = [
  "All",
  "Exterior",
  "Living",
  "Private",
];

function SceneDock<K extends string>({
  items,
  currentScene,
  loadingScene,
  cachedUrls,
  onSelectScene,
}: SceneDockProps<K>) {
  const [expanded, setExpanded] = useState(true);
  const [activeCategory, setActiveCategory] = useState<"All" | SceneCategory>(
    "All"
  );

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const showCategories = useMemo(() => {
    const distinct = new Set(items.map((i) => i.category));
    return distinct.size > 1;
  }, [items]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex flex-col items-center px-3 pb-3 sm:px-5 sm:pb-4">
      <div className="pointer-events-auto flex w-full max-w-5xl flex-col items-center">
        {/* Collapse/Expand Handle + Category Tabs */}
        <div className="mb-2 flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="glass-pill flex h-7 items-center gap-1.5 rounded-full px-3 text-[11px] font-medium text-slate-200 transition-colors hover:border-[#c9a465]/50 hover:text-white cursor-pointer"
          >
            <span>{expanded ? "Hide Scenes" : "Show Scenes"}</span>
            {expanded ? (
              <ChevronDown className="h-3.5 w-3.5 text-[#c9a465]" />
            ) : (
              <ChevronUp className="h-3.5 w-3.5 text-[#c9a465]" />
            )}
          </button>

          {expanded && showCategories && (
            <div className="glass-pill flex items-center gap-1 rounded-full p-0.5">
              {CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                      isSelected
                        ? "bg-[#c9a465] text-[#0a0e17] font-semibold"
                        : "text-slate-300 hover:text-white"
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Collapsible Horizontal Scene Strip */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="glass-luxury w-full rounded-2xl p-2 sm:p-2.5"
            >
              <div className="no-scrollbar flex items-center gap-2.5 overflow-x-auto px-0.5 py-0.5 md:justify-center">
                {filteredItems.map((item) => {
                  const isActive = item.key === currentScene;
                  const isLoading = item.key === loadingScene;
                  const isCached = cachedUrls.has(item.scene.image);

                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => onSelectScene(item.key)}
                      className={cn(
                        "group relative flex shrink-0 flex-col overflow-hidden rounded-xl border transition-transform duration-200 will-change-transform cursor-pointer",
                        isActive
                          ? "border-[#c9a465] ring-2 ring-[#c9a465]/40 shadow-[0_8px_24px_rgba(201,164,101,0.28)] scale-[1.03]"
                          : "border-white/12 opacity-80 hover:opacity-100 hover:-translate-y-0.5 hover:border-white/30"
                      )}
                    >
                      <div className="relative h-14 w-24 overflow-hidden bg-slate-900 sm:h-16 sm:w-28">
                        <img
                          src={item.scene.thumbnail || item.scene.image}
                          alt={item.label}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />

                        {/* Dark gradient for label readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                        {/* Cached / Instant indicator dot */}
                        {isCached && !isLoading && (
                          <span
                            title="Preloaded in memory — instant transition"
                            className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400/90 shadow-[0_0_6px_rgba(52,211,153,0.9)]"
                          />
                        )}

                        {/* Loading spinner overlay if clicked before prefetch completed */}
                        {isLoading && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/55">
                            <Loader2 className="h-4 w-4 animate-spin text-[#c9a465]" />
                          </div>
                        )}

                        {/* Label */}
                        <div className="absolute inset-x-1.5 bottom-1 flex items-center justify-between">
                          <span
                            className={cn(
                              "truncate text-[10px] font-medium tracking-wide",
                              isActive ? "text-[#f2d69b] font-semibold" : "text-slate-100"
                            )}
                          >
                            {item.shortLabel}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default SceneDock;
