import { ChevronLeft, Compass, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BrandLogo from "./BrandLogo";

interface HeaderProps {
  showBackButton?: boolean;
  title?: string;
  subtitle?: string;
  onResetView?: () => void;
  onToggleInfo?: () => void;
}

const Header = ({
  showBackButton = true,
  title = "Riverside Residences",
  subtitle = "Interactive Masterplan",
  onResetView,
  onToggleInfo,
}: HeaderProps) => {
  const navigate = useNavigate();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-center px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="glass-pill pointer-events-auto flex w-full max-w-5xl items-center justify-between gap-3 rounded-full px-2.5 py-2 sm:px-4">
        {/* Left: Back button + Brand */}
        <div className="flex items-center gap-2 sm:gap-3">
          {showBackButton && (
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex h-9 items-center gap-1 rounded-full border border-white/12 bg-white/6 px-3 text-xs font-medium text-slate-100 transition-colors hover:border-[#c9a465]/50 hover:bg-white/12 cursor-pointer"
              aria-label="Go back"
            >
              <ChevronLeft className="h-4 w-4 text-[#c9a465]" />
              <span className="hidden sm:inline">Back</span>
            </button>
          )}
          <BrandLogo size="sm" subtitle="3D Visualization" className="pl-1" />
        </div>

        {/* Center: Location badge */}
        <div className="hidden md:flex flex-col items-center text-center">
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#c9a465]">
            {subtitle}
          </span>
          <span className="font-display text-sm font-semibold text-white">
            {title}
          </span>
        </div>

        {/* Right: Quick Controls */}
        <div className="flex items-center gap-1.5">
          {onResetView && (
            <button
              type="button"
              onClick={onResetView}
              className="flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 text-xs font-medium text-slate-200 transition-colors hover:border-[#c9a465]/50 hover:bg-white/12 cursor-pointer"
              title="Reset camera view"
            >
              <Compass className="h-3.5 w-3.5 text-[#c9a465]" />
              <span className="hidden sm:inline">Reset View</span>
            </button>
          )}
          {onToggleInfo && (
            <button
              type="button"
              onClick={onToggleInfo}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition-colors hover:border-[#c9a465]/50 hover:bg-white/12 cursor-pointer"
              title="Navigation tips"
              aria-label="Navigation tips"
            >
              <Info className="h-4 w-4 text-[#c9a465]" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
