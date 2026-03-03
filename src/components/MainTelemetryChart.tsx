
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts';
import { motion } from 'framer-motion';

export function MainTelemetryChart({ data }: { data: any[] }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel p-6 col-span-1 lg:col-span-2 relative h-96 flex flex-col"
        >
            <h2 className="text-xl font-semibold mb-4 text-white">Live Telemetry</h2>
            <div className="flex-1 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis
                            dataKey="time"
                            stroke="#9fb1c6"
                            tick={{ fontSize: 12, fill: '#9fb1c6' }}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
                        />
                        <YAxis
                            stroke="#9fb1c6"
                            tick={{ fontSize: 12, fill: '#9fb1c6' }}
                            tickLine={false}
                            axisLine={false}
                            dx={-10}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '12px',
                                backdropFilter: 'blur(8px)',
                                color: '#e6eef8'
                            }}
                            itemStyle={{ fontWeight: 500 }}
                        />
                        <Legend wrapperStyle={{ paddingTop: "20px" }} />
                        <Line
                            type="monotone"
                            dataKey="voltage"
                            name="Voltage (V)"
                            stroke="#ffb020"
                            strokeWidth={3}
                            dot={false}
                            activeDot={{ r: 6, opacity: 0.8 }}
                            isAnimationActive={false}
                        />
                        <Line
                            type="monotone"
                            dataKey="current"
                            name="Current (A)"
                            stroke="#3aa0ff"
                            strokeWidth={3}
                            dot={false}
                            activeDot={{ r: 6, opacity: 0.8 }}
                            isAnimationActive={false}
                        />
                        <Line
                            type="monotone"
                            dataKey="power"
                            name="Power (W)"
                            stroke="#7c5cff"
                            strokeWidth={3}
                            dot={false}
                            activeDot={{ r: 6, opacity: 0.8 }}
                            isAnimationActive={false}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}
