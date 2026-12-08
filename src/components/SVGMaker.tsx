import { motion } from "framer-motion"

const SvgMarker = ({
    x,
    y,
    label,
}: {
    x: number
    y: number
    label: string
}) => {
    return (
        <foreignObject
            x={x - 60}
            y={y - 60}
            width={150}
            height={200}
            style={{ overflow: "visible" }}
        >
            <motion.div
                className="relative flex items-center justify-center"
                animate={{ y: [0, -8, 0] }}
                transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                {/* Pulsing Glow Ring */}
                <motion.div
                    className="absolute size-20 rounded-full border-2 border-white/70"
                    animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeOut",
                    }}
                />

                {/* Main Marker */}
                <div className="size-14 bg-white p-[3px] rounded-full relative shadow-2xl">
                    <div className="bg-primary rounded-full flex items-center justify-center text-xs h-full w-full font-semibold relative z-10 text-white">
                        {label}
                    </div>

                    {/* Pointer */}
                    <div className="bg-white rotate-45 size-6 absolute top-9.5 left-1/2 -translate-x-1/2 shadow-md"></div>
                </div>
            </motion.div>
        </foreignObject>
    )
}

export default SvgMarker