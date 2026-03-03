import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'react-hot-toast';
import { Sun } from 'lucide-react';

import { KPIGrid } from './components/KPIGrid';
import { MainTelemetryChart } from './components/MainTelemetryChart';
import { DutyGauge } from './components/DutyGauge';
import { LottieSun } from './components/LottieSun';

// Generate some initial dummy data
const initialChartData = Array.from({ length: 20 }, (_, i) => ({
  time: new Date(Date.now() - (20 - i) * 1000).toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' }),
  voltage: 12 + Math.random() * 2,
  current: 8 + Math.random() * 2,
  power: 100 + Math.random() * 20,
}));

function App() {
  const [chartData, setChartData] = useState(initialChartData);
  const [telemetry, setTelemetry] = useState({
    pvVoltage: 42.5,
    pvCurrent: 8.4,
    batteryVoltage: 13.8,
    power: 357.0,
    dutyCycle: 72.5,
    irradiance: 850,
  });

  // Simulator for real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry((prev) => {
        const newTemp = {
          pvVoltage: 40 + Math.random() * 5,
          pvCurrent: 8 + Math.random() * 2,
          batteryVoltage: 13.5 + Math.random() * 1,
          dutyCycle: 65 + Math.random() * 20,
          irradiance: Math.max(0, Math.min(1000, prev.irradiance + (Math.random() - 0.5) * 50)),
        };
        const power = newTemp.pvVoltage * newTemp.pvCurrent;
        
        // Random warnings toast
        if (newTemp.pvVoltage > 44.5) {
          toast.error('Warning: High PV Voltage Detected!', { id: 'pv-warning' });
        } else {
          toast.dismiss('pv-warning');
        }

        if (newTemp.dutyCycle > 84) {
          toast.error('Warning: Duty Cycle Approaching Limit', { id: 'duty-warning', icon: '⚠️' });
        } else {
          toast.dismiss('duty-warning');
        }

        setChartData((prevChart) => {
          const newData = [...prevChart.slice(1), {
            time: new Date().toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' }),
            voltage: Number(newTemp.pvVoltage.toFixed(1)),
            current: Number(newTemp.pvCurrent.toFixed(2)),
            power: Number(power.toFixed(0)),
          }];
          return newData;
        });

        return { ...newTemp, power };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-page text-text overflow-hidden font-sans pb-10">
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            background: '#0b1220',
            color: '#e6eef8',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(8px)',
          }
        }} 
      />

      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="container mx-auto px-4 pt-6 max-w-7xl"
        >
          {/* Header */}
          <header className="flex justify-between items-center mb-8 glass-panel px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="bg-accent/20 p-2 rounded-lg text-accent">
                <Sun size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">Smart Solar Dashboard</h1>
                <p className="text-sm text-muted">MPPT Charge Controller Live Telemetry</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
              </span>
              <span className="text-sm font-medium text-muted hidden sm:inline-block">System Online</span>
            </div>
          </header>

          <main className="flex flex-col gap-6">
            {/* KPI Row */}
            <KPIGrid data={telemetry} />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Telemetry Line Chart */}
              <MainTelemetryChart data={chartData} />

              {/* Lottie Sun Module */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: 0.2 }}
                className="col-span-1 lg:col-span-1"
              >
                <LottieSun irradiance={telemetry.irradiance} />
              </motion.div>

              {/* Duty Gauge Module */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: 0.3 }}
                className="col-span-1 lg:col-span-1"
              >
                <DutyGauge duty={telemetry.dutyCycle} />
              </motion.div>
            </div>
          </main>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
