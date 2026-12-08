import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface LoadingScreenProps {
    onEnter: () => void;
}

const LoadingScreen = ({ onEnter, }: LoadingScreenProps) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let current = 0;
        const interval = setInterval(() => {
            current += Math.random() * 15;
            if (current >= 100) {
                current = 100;
                clearInterval(interval);
            }
            setProgress(current);
        }, 200);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-black/50 backdrop-blur-2xl"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        >
            {/* Animated background rings */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full border border-primary/20"
                        style={{
                            width: 200 + i * 150,
                            height: 200 + i * 150,
                        }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20 + i * 10, repeat: Infinity, ease: "linear" }}
                    />
                ))}
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
                {/* Logo / title */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-display font-bold mb-4 glow-text text-white"
                >
                    KBRC VR-360
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-gray-300 mb-10 leading-relaxed"
                >
                    Explore KBRC Virtual Center – a 3D metaverse experience to interact with services, advisors, and project spaces.
                </motion.p>

                {/* Progress bar */}
                <div className="w-64 h-1 rounded-full bg-secondary mb-4 overflow-hidden">
                    <motion.div
                        className="h-full rounded-full bg-primary"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>

                {progress < 100 ? (
                    <p className="text-xs text-gray-300">Loading environment… {Math.round(progress)}%</p>
                ) : (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={onEnter}
                        className="mt-2 px-8 py-3 rounded-xl bg-primary font-display font-semibold text-white glow-box cursor-pointer"
                    >
                        Start Exploring
                    </motion.button>
                )}
            </div>
        </motion.div>
    );
};

export default LoadingScreen;
