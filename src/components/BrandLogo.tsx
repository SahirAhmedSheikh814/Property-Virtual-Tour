import { cn } from "@/lib/utils";

export const PEN_TECH_LOGO_URL = "/assets/city/Pen%20Tehnologies%20Logo.jpeg";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  subtitle?: string;
  className?: string;
}

const sizeMap = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-20 w-20",
};

const BrandLogo = ({
  size = "sm",
  showText = true,
  subtitle,
  className,
}: BrandLogoProps) => {
  return (
    <div className={cn("flex items-center gap-2.5 select-none", className)}>
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-[#c9a465]/50 shadow-[0_0_20px_rgba(201,164,101,0.22)]",
          sizeMap[size]
        )}
      >
        <img
          src={PEN_TECH_LOGO_URL}
          alt="Pen Technologies Logo"
          className="h-full w-full object-cover scale-[1.03]"
          draggable={false}
        />
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-sm font-semibold tracking-tight text-white">
            Pen <span className="text-[#c9a465]">Technologies</span>
          </span>
          {subtitle && (
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
