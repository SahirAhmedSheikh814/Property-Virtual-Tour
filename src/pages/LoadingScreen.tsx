import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { PEN_TECH_LOGO_URL } from "@/components/BrandLogo";

interface LoadingScreenProps {
  onEnter: () => void;
  preloadUrl?: string;
}

const LoadingScreen = ({
  onEnter,
  preloadUrl = "/assets/city/1-TOP VIEW.webp",
}: LoadingScreenProps) => {
  const [progress, setProgress] = useState(12);
  const [assetReady, setAssetReady] = useState(false);

  useEffect(() => {
    let active = true;

    // Smooth visual progress while real WebP map preloads + decodes
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (assetReady) return 100;
        if (prev >= 90) return 90;
        return Math.min(90, prev + Math.random() * 14 + 6);
      });
    }, 90);

    const img = new Image();
    img.decoding = "async";
    img.onload = async () => {
      try {
        if (typeof img.decode === "function") {
          await img.decode();
        }
      } catch {
        // Ignore decode warnings
      }
      if (!active) return;
      setAssetReady(true);
      setProgress(100);
    };
    img.onerror = () => {
      if (!active) return;
      setAssetReady(true);
      setProgress(100);
    };
    img.src = preloadUrl;

    // Quietly warm town perspective map in background
    const townWarm = new Image();
    townWarm.decoding = "async";
    townWarm.src = "/assets/city/2-PERSPECTIVE.webp";

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [preloadUrl, assetReady]);

  const isReady = progress >= 100;

  return (
    <motion.div
      className="fixed inset-0 z-100 flex flex-col items-center justify-center overflow-hidden bg-[#0a0e17]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Subtle architectural ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(201, 164, 101, 0.14) 0%, rgba(10, 14, 23, 0.94) 55%, #060910 100%)",
        }}
      />

      {/* GPU-accelerated subtle rotating architectural rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        {[260, 400, 560].map((size, i) => (
          <motion.div
            key={size}
            className="absolute rounded-full border border-[#c9a465]/12 will-change-transform"
            style={{ width: size, height: size }}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{
              duration: 34 + i * 14,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Center Card */}
      <div className="relative z-10 flex max-w-lg flex-col items-center px-6 text-center">
        {/* Pen Technologies Circular Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-7"
        >
          <div className="absolute -inset-3 rounded-full bg-[#c9a465]/20 blur-2xl" />
          <div className="relative h-28 w-28 overflow-hidden rounded-full bg-white ring-2 ring-[#c9a465]/60 shadow-[0_20px_60px_rgba(0,0,0,0.65)] sm:h-32 sm:w-32">
            <img
              src={PEN_TECH_LOGO_URL}
              alt="Pen Technologies"
              className="h-full w-full object-cover scale-[1.03]"
              draggable={false}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.55 }}
          className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#c9a465]/30 bg-[#c9a465]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e5c687]"
        >
          <Sparkles className="h-3 w-3" />
          Interactive 3D Property Showcase
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
        >
          Pen <span className="text-[#c9a465]">Technologies</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.6 }}
          className="mt-3 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base"
        >
          Experience luxury architectural residences with zero-lag 360° panoramic
          walkthroughs and spatial masterplan navigation.
        </motion.p>

        {/* Progress Bar */}
        <div className="mt-8 w-64 sm:w-72">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#a98143] via-[#d9b677] to-[#f1dab0]"
              initial={{ width: "0%" }}
              animate={{ width: `${Math.round(progress)}%` }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[11px] font-medium tracking-wider text-slate-400">
            <span>{isReady ? "ENVIRONMENT READY" : "INITIALIZING 3D ENGINE"}</span>
            <span className="tabular-nums text-[#e5c687]">
              {Math.round(progress)}%
            </span>
          </div>
        </div>

        {/* Enter Button */}
        <div className="mt-6 min-h-[52px] flex items-center justify-center">
          {isReady && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onEnter}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#c9a465] to-[#e2c284] px-7 py-3.5 font-display text-sm font-semibold text-[#0a0e17] shadow-[0_12px_36px_rgba(201,164,101,0.35)] transition-shadow hover:shadow-[0_16px_44px_rgba(201,164,101,0.5)] cursor-pointer"
            >
              <span>Enter Virtual Tour</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </motion.button>
          )}
        </div>
      </div>

      {/* Footer note */}
      <div className="absolute bottom-5 text-[11px] tracking-[0.16em] uppercase text-slate-500">
        Powered by Pen Technologies • WebGL 360° Engine
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
