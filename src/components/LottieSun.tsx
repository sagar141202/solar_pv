import { motion } from 'framer-motion';
import { Sun } from 'lucide-react';
import Lottie from 'lottie-react';

interface LottieSunProps {
    irradiance: number; // 0 to 1000 W/m2
    lottieData?: any; // Pass actual Lottie JSON data here
}

export function LottieSun({ irradiance, lottieData }: LottieSunProps) {
    // Normalize irradiance between 0 and 1 for glow intensity
    const normalizedIrradiance = Math.min(Math.max(irradiance / 1200, 0), 1);

    // Calculate dynamic glow and size based on irradiance
    const glowOpacity = 0.2 + normalizedIrradiance * 0.8;
    const scale = 1 + normalizedIrradiance * 0.15;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-panel p-6 flex flex-col items-center justify-center relative w-full h-96 overflow-hidden"
        >
            <h2 className="text-xl font-semibold mb-2 text-white absolute top-6 left-6 z-10">
                Solar Irradiance
            </h2>

            <div className="relative flex items-center justify-center w-full h-full">
                {/* Glowing Background */}
                <motion.div
                    animate={{
                        boxShadow: `0 0 ${40 + normalizedIrradiance * 100}px ${10 + normalizedIrradiance * 30}px rgba(255, 176, 32, ${glowOpacity})`,
                        scale: scale
                    }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="absolute w-24 h-24 rounded-full bg-warning/20 blur-2xl z-0"
                />

                <div className="z-10 relative">
                    {lottieData ? (
                        <motion.div
                            animate={{ scale }}
                            transition={{ duration: 0.5 }}
                            style={{ width: 140, height: 140 }}
                        >
                            <Lottie animationData={lottieData} loop={true} />
                        </motion.div>
                    ) : (
                        <motion.div
                            animate={{
                                scale: [scale, scale + 0.05, scale],
                                rotate: 360
                            }}
                            transition={{
                                scale: { repeat: Infinity, duration: 2, ease: "easeInOut" },
                                rotate: { repeat: Infinity, duration: 20, ease: "linear" }
                            }}
                            className="text-warning flex items-center justify-center"
                        >
                            <Sun size={120} strokeWidth={1.5} />
                        </motion.div>
                    )}
                </div>
            </div>

            <div className="absolute bottom-6 flex flex-col items-center justify-center">
                <motion.span
                    key={Math.round(irradiance)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl font-bold tracking-tight text-white"
                >
                    {Math.round(irradiance)} <span className="text-xl text-muted font-medium">W/m²</span>
                </motion.span>
            </div>
        </motion.div>
    );
}
