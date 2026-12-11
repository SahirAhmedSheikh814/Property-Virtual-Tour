import Header from "@/components/header";
import Clouds from "@/components/ui/Clouds";
import SvgMarker from "@/components/SVGMaker";
import LoadingScreen from "./LoadingScreen";
import { useIsMobile } from "@/hooks/use-mobile";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin, Minus, Plus, RotateCcw, X } from "lucide-react";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  TransformComponent,
  TransformWrapper,
  type ReactZoomPanPinchContentRef,
} from "react-zoom-pan-pinch";

const ParentMap = () => {
  const [entered, setEntered] = useState(false);
  const [modal, setModal] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const transformComponentRef = useRef<ReactZoomPanPinchContentRef | null>(null);

  const initScale = isMobile ? 2.4 : 1;
  const minScale = isMobile ? 1.5 : 1;
  const maxScale = 4;
  const [scale, setScale] = useState(initScale);

  return (
    <>
      <AnimatePresence>
        {!entered && (
          <LoadingScreen
            onEnter={() => setEntered(true)}
            preloadUrl="/assets/city/1-TOP VIEW.webp"
          />
        )}
      </AnimatePresence>

      <div className="relative h-screen w-full overflow-hidden bg-[#0a0e17]">
        <Clouds />
        <Header
          showBackButton={false}
          title="Masterplan Aerial View"
          subtitle="Pen Technologies • Portfolio"
          onResetView={() => transformComponentRef.current?.resetTransform?.()}
          onToggleInfo={() => setShowHint((prev) => !prev)}
        />

        <motion.div
          className="relative h-full w-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <TransformWrapper
              initialScale={initScale}
              minScale={minScale}
              maxScale={maxScale}
              limitToBounds={true}
              centerOnInit={true}
              centerZoomedOut={false}
              panning={{ disabled: false }}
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
                    {/* Floating Bottom-Left Zoom Controls */}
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

                    {/* Subtle Instruction Pill */}
                    <AnimatePresence>
                      {showHint && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          className="glass-pill fixed bottom-4 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 rounded-full px-4 py-1.5 text-xs text-slate-300 md:flex"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#c9a465]" />
                          <span>
                            Drag to pan • Scroll to zoom • Select{" "}
                            <strong className="text-white">RR</strong> pin to
                            explore district
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <TransformComponent
                      wrapperStyle={{ width: "100%", height: "100%" }}
                      contentStyle={{ width: "100%", height: "100%" }}
                    >
                      <div className="relative h-full w-full flex items-center justify-center">
                        <div className="relative">
                          <img
                            src="/assets/city/1-TOP VIEW.webp"
                            alt="Masterplan Aerial View"
                            className="h-full w-full object-contain select-none"
                            draggable={false}
                            decoding="async"
                          />

                          {/* SVG Overlay - Preserving exact 1920x1080 coordinates */}
                          <svg
                            className="absolute inset-0 h-full w-full"
                            viewBox="0 0 1920 1080"
                            preserveAspectRatio="xMidYMid meet"
                          >
                            <g
                              className="highlight-group cursor-pointer"
                              onClick={(e) => {
                                e.stopPropagation();
                                setModal((prev) => !prev);
                              }}
                            >
                              <SvgMarker x={1320} y={500} label="RR" />
                              <polygon points="1170,500 1520,500 1520,1040 1170,1040" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    </TransformComponent>
                  </>
                );
              }}
            </TransformWrapper>
        </motion.div>

        {/* Luxury Property Preview Card */}
        <AnimatePresence>
          {modal && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="glass-luxury fixed right-4 bottom-4 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-2xl p-5 will-change-transform"
            >
              <button
                type="button"
                onClick={() => setModal(false)}
                className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/12 hover:text-white cursor-pointer"
                aria-label="Close details"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c9a465]">
                <MapPin className="h-3 w-3" />
                <span>Featured District</span>
              </div>

              <h3 className="mt-1 font-display text-lg font-bold text-white">
                Riverside Residences
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Premium waterfront living with panoramic skyline vistas and
                landscaped avenues. Explore 45 luxury residences across three
                architectural street wings.
              </p>

              <button
                type="button"
                onClick={() => navigate("/town")}
                className="group mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#c9a465] to-[#e2c284] px-4 py-2.5 font-display text-xs font-semibold text-[#0a0e17] shadow-[0_8px_24px_rgba(201,164,101,0.3)] transition-all hover:brightness-105 cursor-pointer"
              >
                <span>Explore District Perspective</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default ParentMap;
