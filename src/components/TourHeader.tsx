import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  Compass,
  Loader2,
  Maximize2,
  Minimize2,
  PanelRightOpen,
  RotateCw,
  Share2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import { cn } from "@/lib/utils";

interface TourHeaderProps {
  sceneTitle: string;
  sceneCategory?: string;
  isTransitioning?: boolean;
  transitionLabel?: string;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
  gyroSupported?: boolean;
  gyroActive?: boolean;
  onToggleGyro?: () => void;
  ambientActive: boolean;
  onToggleAmbient: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  drawerOpen: boolean;
  onToggleDrawer: () => void;
  backTo?: string;
}

const TourHeader = ({
  sceneTitle,
  sceneCategory,
  isTransitioning = false,
  transitionLabel,
  autoRotate,
  onToggleAutoRotate,
  gyroSupported = false,
  gyroActive = false,
  onToggleGyro,
  ambientActive,
  onToggleAmbient,
  isFullscreen,
  onToggleFullscreen,
  drawerOpen,
  onToggleDrawer,
  backTo,
}: TourHeaderProps) => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Pen Technologies — ${sceneTitle}`,
          url: shareUrl,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      // Fallback copy
      try {
        await navigator.clipboard?.writeText(shareUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } catch {
        // Ignore clipboard denial
      }
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-col items-center gap-2 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="glass-pill pointer-events-auto flex w-full max-w-6xl items-center justify-between gap-2 rounded-full px-2.5 py-1.5 sm:px-4 sm:py-2">
        {/* Left: Back + Pen Technologies Logo */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
            className="flex h-8 shrink-0 items-center gap-1 rounded-full border border-white/12 bg-white/6 px-2.5 text-xs font-medium text-slate-100 transition-colors hover:border-[#c9a465]/50 hover:bg-white/12 sm:h-9 sm:px-3 cursor-pointer"
            aria-label="Back to previous view"
          >
            <ChevronLeft className="h-4 w-4 text-[#c9a465]" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <BrandLogo
            size="sm"
            showText={true}
            className="hidden lg:flex pl-0.5"
          />
          <BrandLogo size="sm" showText={false} className="flex lg:hidden" />
        </div>

        {/* Center: Active Room Name Badge with Smooth Animated Swap */}
        <div className="flex min-w-0 flex-1 items-center justify-center px-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={isTransitioning && transitionLabel ? `loading-${transitionLabel}` : sceneTitle}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="flex items-center gap-2 truncate rounded-full border border-white/10 bg-white/5 px-3 py-1 sm:px-4"
            >
              {isTransitioning ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[#c9a465]" />
                  <span className="truncate font-display text-xs font-semibold text-[#e5c687] sm:text-sm">
                    Preparing {transitionLabel || sceneTitle}…
                  </span>
                </>
              ) : (
                <>
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#c9a465] shadow-[0_0_8px_#c9a465]" />
                  {sceneCategory && (
                    <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      {sceneCategory}
                    </span>
                  )}
                  <span className="hidden sm:inline text-white/20">•</span>
                  <span className="truncate font-display text-xs font-semibold text-white sm:text-sm">
                    {sceneTitle}
                  </span>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Quick Action Controls */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <ActionIconBtn
            active={autoRotate}
            onClick={onToggleAutoRotate}
            title={autoRotate ? "Pause auto-rotate" : "Start auto-rotate"}
          >
            <RotateCw
              className={cn("h-4 w-4", autoRotate && "animate-spin")}
              style={autoRotate ? { animationDuration: "8s" } : undefined}
            />
          </ActionIconBtn>

          {gyroSupported && onToggleGyro && (
            <ActionIconBtn
              active={gyroActive}
              onClick={onToggleGyro}
              title={gyroActive ? "Disable gyroscope" : "Enable gyroscope look"}
            >
              <Compass className="h-4 w-4" />
            </ActionIconBtn>
          )}

          <ActionIconBtn
            active={ambientActive}
            onClick={onToggleAmbient}
            title={ambientActive ? "Mute ambient audio" : "Play ambient audio"}
            className="hidden sm:flex"
          >
            {ambientActive ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </ActionIconBtn>

          <ActionIconBtn
            active={copied}
            onClick={handleShare}
            title={copied ? "Link copied!" : "Share view link"}
            className="hidden sm:flex"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" />
            ) : (
              <Share2 className="h-4 w-4" />
            )}
          </ActionIconBtn>

          <ActionIconBtn
            active={isFullscreen}
            onClick={onToggleFullscreen}
            title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </ActionIconBtn>

          <button
            type="button"
            onClick={onToggleDrawer}
            className={cn(
              "ml-0.5 flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition-colors sm:h-9 sm:px-3.5 cursor-pointer",
              drawerOpen
                ? "border-[#c9a465] bg-[#c9a465] text-[#0a0e17]"
                : "border-white/12 bg-white/6 text-slate-100 hover:border-[#c9a465]/50 hover:bg-white/12"
            )}
            title="Property details & floorplan"
          >
            <PanelRightOpen className="h-4 w-4" />
            <span className="hidden md:inline">Details</span>
          </button>
        </div>
      </div>

      {/* Subtle Copy Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="glass-pill rounded-full px-3.5 py-1 text-xs font-medium text-emerald-300"
          >
            Tour link copied to clipboard
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

interface ActionIconBtnProps {
  active?: boolean;
  onClick: () => void;
  title: string;
  className?: string;
  children: React.ReactNode;
}

const ActionIconBtn = ({
  active = false,
  onClick,
  title,
  className,
  children,
}: ActionIconBtnProps) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    aria-label={title}
    className={cn(
      "flex h-8 w-8 items-center justify-center rounded-full border transition-colors sm:h-9 sm:w-9 cursor-pointer",
      active
        ? "border-[#c9a465]/70 bg-[#c9a465]/20 text-[#e5c687]"
        : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:bg-white/10 hover:text-white",
      className
    )}
  >
    {children}
  </button>
);

export default TourHeader;
