import Header from "@/components/header";
import FacilityBadge from "@/components/resources-badge";
import SvgMarker from "@/components/SVGMaker";
import Clouds from "@/components/ui/Clouds";
import { useIsMobile } from "@/hooks/use-mobile";
import { AnimatePresence, motion } from "framer-motion";
import {
  Armchair,
  ArrowRight,
  Bath,
  BedDouble,
  ChefHat,
  DoorOpen,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Sofa,
  Utensils,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  TransformComponent,
  TransformWrapper,
  type ReactZoomPanPinchContentRef,
} from "react-zoom-pan-pinch";

interface StreetZone {
  id: 1 | 2 | 3;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  route: string;
}

const STREET_ZONES: Record<1 | 2 | 3, StreetZone> = {
  1: {
    id: 1,
    code: "PVS",
    title: "Palm Vista Street",
    subtitle: "Signature Living • Wing A",
    description:
      "Exclusive modern residences framed by landscaped greenery and serene walkways. Generous living salons, natural daylight, and bespoke stone finishes throughout.",
    route: "/street/3d/1",
  },
  2: {
    id: 2,
    code: "AFB",
    title: "Al Fursan Boulevard",
    subtitle: "Premium Residences • Wing B",
    description:
      "Refined urban architecture featuring open-plan entertaining layouts, expansive terraces, and seamless indoor-outdoor connectivity.",
    route: "/street/3d/2",
  },
  3: {
    id: 3,
    code: "SCA",
    title: "Skyline Crest Avenue",
    subtitle: "Luxury Heights • Wing C",
    description:
      "Elevated residences offering commanding boulevard perspectives, private suite quarters, and refined architectural craftsmanship.",
    route: "/street/3d/3",
  },
};

const Town = () => {
  const [activeZone, setActiveZone] = useState<1 | 2 | 3 | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [showHint, setShowHint] = useState(true);

  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const transformComponentRef = useRef<ReactZoomPanPinchContentRef | null>(null);

  const initScale = isMobile ? 2 : 1;
  const minScale = isMobile ? 1.5 : 1;
  const maxScale = 4;
  const [scale, setScale] = useState(initScale);

  const selectedZone = activeZone ? STREET_ZONES[activeZone] : null;

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#0a0e17]">
      <Clouds />
      <Header
        showBackButton={true}
        title="Riverside Residences"
        subtitle="Select a Street Wing"
        onResetView={() => transformComponentRef.current?.resetTransform?.()}
        onToggleInfo={() => setShowHint((prev) => !prev)}
      />

      {/* Non-blocking subtle reveal spinner until 707KB WebP aerial paints */}
      <AnimatePresence>
        {!imageLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#0a0e17]"
          >
            <div className="h-1.5 w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full w-1/2 rounded-full bg-[#c9a465]"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <p className="mt-3 text-xs font-medium tracking-widest uppercase text-slate-400">
              Loading Perspective View…
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Perspective Map */}
      <div className="relative h-full w-full overflow-hidden">
          <TransformWrapper
            initialScale={initScale}
            minScale={minScale}
            maxScale={maxScale}
            limitToBounds={true}
            centerOnInit={true}
            disablePadding={true}
            wheel={{ step: 0.2 }}
            doubleClick={{ disabled: false }}
            ref={transformComponentRef}
            onTransformed={({ instance }) => {
              setScale(instance.transformState.scale);
            }}
          >
            {({ zoomIn, zoomOut, resetTransform }) => {
              const isMaxZoom = scale >= maxScale;
              const isMinZoom = scale <= minScale;

              return (
                <>
                  {/* Zoom Controls */}
                  <div className="glass-pill fixed bottom-4 left-4 z-30 flex flex-col gap-1.5 rounded-2xl p-1.5">
                    <button
                      type="button"
                      onClick={() => zoomIn()}
                      disabled={isMaxZoom}
                      title="Zoom in"
                      aria-label="Zoom in"
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/6 text-white transition-colors hover:bg-white/14 disabled:opacity-35 cursor-pointer"
                    >
                      <Plus className="h-4 w-4 text-[#c9a465]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => zoomOut()}
                      disabled={isMinZoom}
                      title="Zoom out"
                      aria-label="Zoom out"
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/6 text-white transition-colors hover:bg-white/14 disabled:opacity-35 cursor-pointer"
                    >
                      <Minus className="h-4 w-4 text-[#c9a465]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => resetTransform()}
                      title="Reset zoom"
                      aria-label="Reset zoom"
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/6 text-slate-300 transition-colors hover:bg-white/14 hover:text-white cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Quick Wing Switcher Pill */}
                  <AnimatePresence>
                    {showHint && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="glass-pill fixed bottom-4 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-1.5 rounded-full p-1 md:flex"
                      >
                        {([1, 2, 3] as const).map((id) => {
                          const z = STREET_ZONES[id];
                          const isSelected = activeZone === id;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => setActiveZone(id)}
                              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-[#c9a465] text-[#0a0e17] font-semibold"
                                  : "text-slate-300 hover:bg-white/8 hover:text-white"
                              }`}
                            >
                              {z.code} • {z.title}
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <TransformComponent
                    wrapperStyle={{ width: "100%", height: "100%" }}
                    contentStyle={{ width: "100%", height: "100%" }}
                  >
                    <div className="relative flex h-full w-full items-center justify-center">
                      <div className="relative">
                        <img
                          src="/assets/city/2-PERSPECTIVE.webp"
                          alt="Riverside Residences Perspective Map"
                          className={`h-full w-full object-contain select-none transition-opacity duration-500 ${
                            imageLoaded ? "opacity-100" : "opacity-0"
                          }`}
                          draggable={false}
                          decoding="async"
                          onLoad={() => setImageLoaded(true)}
                        />

                        {/* SVG Overlay - Preserving exact 1920x1080 polygons & markers */}
                        <svg
                          className="absolute inset-0 h-full w-full"
                          viewBox="0 0 1920 1080"
                          preserveAspectRatio="xMidYMid meet"
                        >
                          <g
                            className="highlight-group cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveZone((prev) => (prev === 1 ? null : 1));
                            }}
                          >
                            <SvgMarker x={480} y={470} label="PVS" />
                            <polygon points="680,380 690,420 485,565 470,520" />
                            <polygon points="275,640 310,720 175,820 85,760" />
                          </g>

                          <g
                            className="highlight-group cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveZone((prev) => (prev === 2 ? null : 2));
                            }}
                          >
                            <SvgMarker x={520} y={200} label="AFB" />
                            <polygon points="410,180 655,260 660,280 370,200" />
                          </g>

                          <g
                            className="highlight-group cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveZone((prev) => (prev === 3 ? null : 3));
                            }}
                          >
                            <SvgMarker x={1520} y={470} label="SCA" />
                            <polygon points="1340,430 1830,580 1810,610 1320,480" />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </TransformComponent>
                </>
              );
            }}
          </TransformWrapper>
      </div>

      {/* Selected Residence Wing Luxury Card */}
      <AnimatePresence>
        {selectedZone && (
          <motion.div
            key={selectedZone.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="glass-luxury fixed right-4 bottom-4 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-2xl p-5 will-change-transform"
          >
            <button
              type="button"
              onClick={() => setActiveZone(null)}
              className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/12 hover:text-white cursor-pointer"
              aria-label="Close wing details"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c9a465]">
              <MapPin className="h-3 w-3" />
              <span>{selectedZone.subtitle}</span>
            </div>

            <h3 className="mt-1 font-display text-lg font-bold text-white">
              {selectedZone.title}
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {selectedZone.description}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <FacilityBadge icon={DoorOpen} text="Foyer" />
              <FacilityBadge icon={Sofa} text="Living" />
              <FacilityBadge icon={Armchair} text="Drawing" />
              <FacilityBadge icon={Utensils} text="Dining" />
              <FacilityBadge icon={ChefHat} text="Kitchen" />
              <FacilityBadge icon={BedDouble} text="2 Bedrooms" />
              <FacilityBadge icon={Bath} text="2 Baths" />
            </div>

            <button
              type="button"
              onClick={() => navigate(selectedZone.route)}
              className="group mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#c9a465] to-[#e2c284] px-4 py-2.5 font-display text-xs font-semibold text-[#0a0e17] shadow-[0_8px_24px_rgba(201,164,101,0.3)] transition-all hover:brightness-105 cursor-pointer"
            >
              <span>Launch 360° Virtual Tour</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Town;
