import type { LucideIcon } from "lucide-react";

const FacilityBadge = ({
  icon: Icon,
  text,
}: {
  icon: LucideIcon;
  text: string;
}) => {
  return (
    <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200">
      <Icon className="h-3.5 w-3.5 text-[#c9a465]" />
      <span>{text}</span>
    </div>
  );
};

export default FacilityBadge;
