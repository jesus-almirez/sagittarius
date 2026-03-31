import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTelemetry } from '../TelemetryContext';
import {
  Send,
  Explore,
  Analytics,
  Schedule,
  Settings,
  Add
} from '../components/Icons';

const Coordinates = () => {
  const { telemetry } = useTelemetry();
  const [isTransmitting, setIsTransmitting] = useState(false);

  const handleTransmit = (e) => {
    e.preventDefault();
    setIsTransmitting(true);
    setTimeout(() => setIsTransmitting(false), 3000);
  };

  return (
    <main className="pt-24 pb-20 px-8 md:pr-32 max-w-[1400px] mx-auto thin-grid">
      <section className="mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-outline-variant/15 pb-8">
          <div>
            <span className="font-label text-secondary tracking-[0.3em] uppercase text-xs mb-2 block">System Telemetry v4.2.0</span>
            <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-on-surface leading-none uppercase">
              {telemetry.currentObject} <span className="nebula-text-gradient">A*</span>
            </h1>
          </div>
          <div className="flex gap-4">
            <div className="bg-surface-container px-6 py-4 rounded-xl border border-outline-variant/10">
              <p className="font-label text-[10px] text-outline uppercase tracking-widest">Local Sidereal Time</p>
              <p className="font-headline text-2xl text-secondary">18:44:22</p>
            </div>
            <div className="bg-surface-container px-6 py-4 rounded-xl border border-outline-variant/10">
              <p className="font-label text-[10px] text-outline uppercase tracking-widest">Visual Magnitude</p>
              <p className="font-headline text-2xl text-primary">{telemetry.magnitude}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 bg-surface-container-low rounded-3xl p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="flex justify-between items-start mb-10">
            <div>
              <h2 className="font-headline text-2xl font-bold mb-1">Celestial Coordinates</h2>
              <p className="text-on-surface-variant text-sm font-body">Real-time epoch tracking (J2000)</p>
            </div>
            <span className="px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-[10px] uppercase font-label tracking-widest">Active Tracking</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="bg-surface-container-highest p-6 rounded-2xl border-l-4 border-secondary">
                <p className="font-label text-xs text-outline uppercase mb-2">Right Ascension</p>
                <div className="flex items-baseline gap-2">
                  <span className="font-headline text-4xl font-bold">18h 55m</span>
                  <span className="font-headline text-xl text-secondary">01s</span>
                </div>
                <div className="mt-4 h-1 bg-surface-container rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '75%' }} className="h-full bg-secondary shadow-[0_0_10px_#00e3fd]"></motion.div>
                </div>
              </div>
              <div className="bg-surface-container-highest p-6 rounded-2xl border-l-4 border-primary">
                <p className="font-label text-xs text-outline uppercase mb-2">Declination</p>
                <div className="flex items-baseline gap-2">
                  <span className="font-headline text-4xl font-bold">-30° 28'</span>
                  <span className="font-headline text-xl text-primary">42"</span>
                </div>
                <div className="mt-4 h-1 bg-surface-container rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '50%' }} className="h-full bg-primary shadow-[0_0_10px_#b6a0ff]"></motion.div>
                </div>
              </div>
            </div>

            <div className="relative min-h-[250px] bg-black/20 rounded-2xl border border-outline-variant/10 flex items-center justify-center">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, rgba(111, 117, 134, 0.4) 1px, transparent 0)", backgroundSize: "20px 20px" }}></div>
              <div className="relative w-48 h-48 border border-outline/20 rounded-full flex items-center justify-center">
                <div className="absolute w-full h-[1px] bg-outline/20"></div>
                <div className="absolute h-full w-[1px] bg-outline/20"></div>
                <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} className="w-2 h-2 bg-secondary rounded-full glow-primary translate-x-8 -translate-y-4"></motion.div>
                <span className="absolute top-2 left-1/2 -translate-x-1/2 font-label text-[8px] text-outline">N</span>
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 font-label text-[8px] text-outline">S</span>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-4 bg-surface-bright/40 backdrop-blur-xl p-8 rounded-3xl border border-outline-variant/15 flex flex-col justify-between h-full">
          <div>
            <h3 className="font-headline text-xl font-bold mb-6">Visibility Window</h3>
            <div className="space-y-6">
              {[
                { label: 'Rise', val: '14:12' },
                { label: 'Transit', val: '18:45' },
                { label: 'Set', val: '23:18' }
              ].map(item => (
                <div key={item.label} className="flex justify-between items-center">
                  <span className="font-label text-xs uppercase tracking-wider text-outline">{item.label}</span>
                  <span className="font-headline text-lg">{item.val} <span className="text-xs text-outline">UTC</span></span>
                </div>
              ))}
            </div>
          </div>
          <button className="mt-8 w-full py-4 rounded-full bg-gradient-to-r from-secondary-container to-primary-container text-white font-headline font-bold text-sm tracking-widest uppercase shadow-[0_10px_20px_rgba(0,104,117,0.3)] hover:scale-[1.02] active:scale-95 transition-all">
            Export Telemetry
          </button>
        </div>

        <div className="md:col-span-12 bg-surface-container rounded-3xl p-8 border border-outline-variant/10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h2 className="font-headline text-2xl font-bold">Luminosity Fluctuations</h2>
              <p className="text-on-surface-variant text-sm font-body">Magnitude delta over 72-hour observation cycle</p>
            </div>
            <div className="flex gap-2">
              <span className="px-4 py-2 bg-surface-container-highest rounded-full text-xs font-label text-secondary border border-secondary/20">24H</span>
              <span className="px-4 py-2 hover:bg-surface-container-highest rounded-full text-xs font-label text-outline cursor-pointer transition-colors">48H</span>
              <span className="px-4 py-2 hover:bg-surface-container-highest rounded-full text-xs font-label text-outline cursor-pointer transition-colors">72H</span>
            </div>
          </div>
          <div className="h-64 w-full relative flex items-end gap-2 overflow-hidden px-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${Math.random() * 60 + 30}%` }}
                className={`flex-1 ${i % 2 === 0 ? 'bg-primary/20' : 'bg-secondary/20'} rounded-t-lg transition-all cursor-crosshair hover:bg-opacity-40 group relative`}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-surface-bright p-1 text-[8px] rounded border border-outline-variant/20 whitespace-nowrap">2.1mag</div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between px-4 mt-4 font-label text-[10px] text-outline tracking-tighter uppercase">
            {['18:00', '22:00', '02:00', '06:00', '10:00', '14:00'].map(t => <span key={t}>{t}</span>)}
          </div>
        </div>

        <div className="md:col-span-5 bg-surface-container-low rounded-3xl p-8 border border-outline-variant/10">
          <h2 className="font-headline text-2xl font-bold mb-2">Observation Log</h2>
          <p className="text-on-surface-variant text-sm font-body mb-8">Record manual sighting data for telemetry validation</p>
          <form className="space-y-6" onSubmit={handleTransmit}>
            <div className="relative">
              <label className="block font-label text-[10px] text-secondary uppercase tracking-[0.2em] mb-2">Sighting Timestamp</label>
              <input className="w-full bg-transparent border-0 border-b border-outline focus:ring-0 focus:border-secondary text-on-surface placeholder:text-outline/40 transition-all py-2" placeholder="2024-05-12T22:30Z" type="text" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {['RA', 'Dec'].map(label => (
                <div key={label}>
                  <label className="block font-label text-[10px] text-outline uppercase tracking-[0.2em] mb-2">Est. {label}</label>
                  <input className="w-full bg-transparent border-0 border-b border-outline focus:ring-0 focus:border-secondary text-on-surface placeholder:text-outline/40 transition-all py-2" placeholder={label === 'RA' ? 'HH MM SS' : '+DD MM SS'} type="text" />
                </div>
              ))}
            </div>
            <div>
              <label className="block font-label text-[10px] text-outline uppercase tracking-[0.2em] mb-2">Optical Equipment</label>
              <select className="w-full bg-surface-container-highest border-0 border-b border-outline focus:ring-0 focus:border-secondary text-on-surface transition-all rounded-t-lg p-2">
                <option>Schmidt-Cassegrain 8"</option>
                <option>Ritchey-Chretien 10"</option>
                <option>Radio Array (Mobile)</option>
                <option>Naked Eye / Binoculars</option>
              </select>
            </div>
            <button className="relative w-full py-4 border border-secondary/30 text-secondary hover:bg-secondary/10 rounded-full font-label text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 overflow-hidden" type="submit">
              <AnimatePresence mode="wait">
                {isTransmitting ? (
                  <motion.div
                    key="transmitting"
                    initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: -20 }}
                    className="flex items-center gap-2"
                  >
                    <div className="w-4 h-4 border-2 border-secondary border-t-transparent rounded-full animate-spin"></div>
                    Transmitting...
                  </motion.div>
                ) : (
                  <motion.div
                    key="idle"
                    initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: -20 }}
                    className="flex items-center gap-2"
                  >
                    <Send size={16} />
                    Transmit Entry
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </form>
        </div>

        <div className="md:col-span-7 bg-surface-container-low rounded-3xl p-8 border border-outline-variant/10 overflow-hidden relative">
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/10 blur-[80px] rounded-full"></div>
          <h3 className="font-headline text-xl font-bold mb-6">Latitudinal Visibility Map</h3>
          <div className="space-y-4">
            {[
              { loc: 'Equator (0°)', status: 'Optimal', width: '25%', right: '25%', color: 'bg-secondary' },
              { loc: '30° North', status: 'Favorable', width: '35%', right: '25%', color: 'bg-primary', op: 'opacity-60' },
              { loc: '60° North', status: 'Limited Horizon', width: '55%', right: '10%', color: 'bg-error', op: 'opacity-40' },
              { loc: '45° South', status: 'Peak Viewing', width: '10%', right: '30%', color: 'bg-secondary', op: 'opacity-80' }
            ].map(row => (
              <div key={row.loc} className="p-4 rounded-xl hover:bg-white/5 transition-all group">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-label text-xs text-on-surface">{row.loc}</span>
                  <span className={`text-[10px] ${row.color.replace('bg-', 'text-')}`}>{row.status}</span>
                </div>
                <div className="w-full h-2 bg-surface-container-highest rounded-full relative">
                  <motion.div
                    initial={{ left: '0%', right: '100%' }}
                    whileInView={{ left: row.width, right: row.right }}
                    className={`absolute inset-y-0 ${row.color} rounded-full ${row.op || ''} ${row.color === 'bg-secondary' ? 'shadow-[0_0_10px_#00e3fd]' : ''}`}
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-low backdrop-blur-xl border-t border-outline-variant/10 px-6 py-4 flex justify-between items-center z-50">
        {[
          { icon: Analytics, label: 'Data', active: true },
          { icon: Explore, label: 'Map' },
          { icon: Add, label: 'Add', fab: true },
          { icon: Schedule, label: 'Events' },
          { icon: Settings, label: 'Config' }
        ].map((item, i) => (
          item.fab ? (
            <button key={i} className="bg-primary -mt-10 w-12 h-12 rounded-full shadow-lg shadow-primary/30 flex items-center justify-center text-on-primary">
              <item.icon size={24} />
            </button>
          ) : (
            <button key={i} className={`flex flex-col items-center gap-1 ${item.active ? 'text-secondary' : 'text-outline'}`}>
              <item.icon size={20} />
              <span className="text-[8px] font-label uppercase">{item.label}</span>
            </button>
          )
        ))}
      </nav>
    </main>
  );
};

export default Coordinates;
