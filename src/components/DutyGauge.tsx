
import { motion } from 'framer-motion';

export function DutyGauge({ duty }: { duty: number }) {
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (duty / 100) * circumference;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-panel p-6 flex flex-col items-center justify-center relative w-full h-96"
        >
            <h2 className="text-xl font-semibold mb-6 text-white absolute top-6 left-6">MPPT Duty Cycle</h2>

            <div className="relative flex items-center justify-center">
                <svg width="200" height="200" viewBox="0 0 160 160" className="transform -rotate-90">
                    <circle
                        cx="80"
                        cy="80"
                        r={radius}
                        fill="transparent"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="12"
                    />
                    <motion.circle
                        cx="80"
                        cy="80"
                        r={radius}
                        fill="transparent"
                        stroke="#00d084"
                        strokeWidth="12"
                        strokeDasharray={circumference}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        strokeLinecap="round"
                    />
                </svg>

                <div className="absolute flex flex-col items-center justify-center">
                    <motion.span
                        className="text-4xl font-bold text-accent tracking-tighter"
                        key={duty}
                        initial={{ opacity: 0.8, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        {duty.toFixed(1)}%
                    </motion.span>
                    <span className="text-muted text-sm mt-1">PWM Duty</span>
                </div>
            </div>
        </motion.div>
    );
}
