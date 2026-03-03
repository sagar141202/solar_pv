
import { motion } from 'framer-motion';
import { Zap, Battery, Sun, Activity } from 'lucide-react';

import { twMerge } from 'tailwind-merge';

interface KPICardProps {
    title: string;
    value: string;
    unit: string;
    icon: React.ElementType;
    color: string;
    delay?: number;
}

export function KPICard({ title, value, unit, icon: Icon, color, delay = 0 }: KPICardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, delay, ease: "easeOut" }}
            className="glass-panel p-5 relative overflow-hidden group"
        >
            <div
                className={twMerge(
                    "absolute -right-6 -top-6 w-24 h-24 rounded-full blur-[40px] opacity-20 group-hover:opacity-40 transition-opacity duration-500",
                    color === 'accent' && 'bg-accent',
                    color === 'info' && 'bg-info',
                    color === 'warning' && 'bg-warning',
                    color === 'violet' && 'bg-violet'
                )}
            />
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-muted text-sm font-medium tracking-wide">{title}</h3>
                <span
                    className={twMerge(
                        "p-2 rounded-xl bg-white/5",
                        color === 'accent' && 'text-accent',
                        color === 'info' && 'text-info',
                        color === 'warning' && 'text-warning',
                        color === 'violet' && 'text-violet'
                    )}
                >
                    <Icon size={18} />
                </span>
            </div>
            <div className="flex items-baseline gap-1">
                <motion.span
                    key={value}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl font-bold tracking-tight text-white"
                >
                    {value}
                </motion.span>
                <span className="text-muted font-medium">{unit}</span>
            </div>
        </motion.div>
    );
}

export function KPIGrid({ data }: { data: any }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard
                title="PV Voltage"
                value={data.pvVoltage.toFixed(1)}
                unit="V"
                icon={Sun}
                color="warning"
                delay={0.1}
            />
            <KPICard
                title="PV Current"
                value={data.pvCurrent.toFixed(2)}
                unit="A"
                icon={Zap}
                color="info"
                delay={0.2}
            />
            <KPICard
                title="Battery V"
                value={data.batteryVoltage.toFixed(1)}
                unit="V"
                icon={Battery}
                color="accent"
                delay={0.3}
            />
            <KPICard
                title="Power"
                value={data.power.toFixed(0)}
                unit="W"
                icon={Activity}
                color="violet"
                delay={0.4}
            />
        </div>
    );
}
