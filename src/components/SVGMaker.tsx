import { motion } from "framer-motion";

const SvgMarker = ({
  x,
  y,
  label,
}: {
  x: number;
  y: number;
  label: string;
}) => {
  return (
    <foreignObject
      x={x - 60}
      y={y - 60}
      width={140}
      height={160}
      style={{ overflow: "visible" }}
    >
      <motion.div
        className="relative flex items-center justify-center will-change-transform"
        animate={{ y: [0, -7, 0] }}
        transition={{
          duration: 2.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* GPU-composited pulsing ring */}
        <motion.div
          className="absolute size-20 rounded-full border border-[#c9a465]/80 will-change-transform"
          animate={{ scale: [0.95, 1.45, 0.95], opacity: [0.65, 0, 0.65] }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />

        {/* Luxury Obsidian + Gold Pin */}
        <div className="relative size-14 rounded-full bg-[#0a0e17]/90 p-[3px] ring-2 ring-[#c9a465] shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-md">
          <div className="relative z-10 flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#d9b677] to-[#a98143] font-display text-xs font-bold tracking-wider text-[#0a0e17]">
            {label}
          </div>

          {/* Pin stem */}
          <div className="absolute top-10 left-1/2 size-5 -translate-x-1/2 rotate-45 rounded-xs bg-[#c9a465] shadow-md" />
        </div>
      </motion.div>
    </foreignObject>
  );
};

export default SvgMarker;
