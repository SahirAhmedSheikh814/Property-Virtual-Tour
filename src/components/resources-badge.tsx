import type { LucideIcon } from "lucide-react";

const FacilityBadge = ({ icon: Icon, text }: { icon: LucideIcon; text: string }) => {
    return (
        <div className="bg-black/20 text-gray-300 backdrop-blur-2xl rounded-md text-xs px-2 py-1 flex gap-1 items-center">
            <Icon className="w-4 h-4" />
            <span>{text}</span>
        </div>
    );
};

export default FacilityBadge;