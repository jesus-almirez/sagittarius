import React from 'react';
import { motion } from 'framer-motion';
import { useTelemetry } from '../TelemetryContext';
import {
  Visibility,
  Thermometer,
  Radio,
  Flare,
  ZoomIn,
  ZoomOut,
  MyLocation,
  ArrowForward
} from '../components/Icons';

const StarChart = () => {
  const { telemetry, updateTelemetry } = useTelemetry();

  const filters = [
    { id: 'Visible Light', icon: Visibility },
    { id: 'Infrared View', icon: Thermometer },
    { id: 'Radio Spectrum', icon: Radio },
    { id: 'X-Ray Scintillation', icon: Flare },
  ];

  const stars = [
    { id: 'NUNKI', top: '33%', left: '25%', spectral: 'B2.5 V', size: 'w-4 h-4', glow: 'shadow-[0_0_20px_#fff]', color: 'bg-white' },
    { id: 'KAUS MEDIA', top: '66%', left: '50%', spectral: 'K3 III', size: 'w-3 h-3', glow: 'shadow-[0_0_15px_#00e3fd]', color: 'bg-secondary' },
    { id: 'KAUS AUSTRALIS', top: '75%', left: '33%', spectral: 'B9.5 III', size: 'w-5 h-5', glow: 'shadow-[0_0_25px_#b6a0ff]', color: 'bg-primary' },
  ];

  const handleStarClick = (star) => {
    updateTelemetry({
      currentObject: star.id,
      systemStatus: `Tracking ${star.id}...`,
    });
  };

  return (
    <main className="min-h-screen pt-24 pb-12 px-8 flex flex-col gap-8 lg:pr-32">
      {/* Interactive Map Area */}
      <section className="relative w-full h-[716px] rounded-3xl overflow-hidden border border-outline-variant/15 group shadow-2xl shadow-primary-dim/10">
        <div className="absolute inset-0 bg-surface-container-low overflow-hidden">
          <motion.img
            animate={{
              filter: telemetry.skyFilter === 'Visible Light' ? 'hue-rotate(0deg)' :
                      telemetry.skyFilter === 'Infrared View' ? 'hue-rotate(180deg) brightness(0.8)' :
                      telemetry.skyFilter === 'Radio Spectrum' ? 'hue-rotate(90deg) contrast(1.2)' :
                      'hue-rotate(270deg) saturate(2)'
            }}
            className="w-full h-full object-cover opacity-60 mix-blend-screen transition-all duration-1000"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnqPXvEqNtE-kXSeoUASFcY6xs9Jgo7tSKJnsrRH5zHDKWNTy5AzU9zdq7CM9DAkFBwFaLzdByyCHS3pLFIEc5Svb842e9bludCgbSSYedOPKfUQTPtO1XYYnAKLTeiWR2p_Su8BU6Q9fIeWVaOcUj4sdkCYrJgqqPPcy9ZRZfv98v4iexRNwFcqZqXEu4zEoNiXiww6SD5l7bzNv0-19kqMxqe2VUz5isz3ZiQtmbRZbKg3nSWcqfxnDhHPJQ31D72pmt857KCqSs"
          />
          <div className="absolute inset-0 hologram-scanline pointer-events-none opacity-20"></div>

          {/* HUD Overlays */}
          <div className="absolute top-8 left-8 p-4 bg-surface-bright/40 backdrop-blur-xl rounded-2xl border border-outline-variant/15 flex flex-col gap-1">
            <span className="text-[10px] font-label tracking-[0.2em] text-secondary uppercase">Sector Tracking</span>
            <h2 className="text-2xl font-headline font-bold text-on-surface">RA 19h 05m | DEC -28°</h2>
          </div>

          {/* Star Pins */}
          {stars.map(star => (
            <motion.button
              key={star.id}
              onClick={() => handleStarClick(star)}
              whileHover={{ scale: 1.5 }}
              className="absolute group/star focus:outline-none"
              style={{ top: star.top, left: star.left }}
            >
              <div className={`${star.size} rounded-full ${star.color} ${star.glow}`}></div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 opacity-0 group-hover/star:opacity-100 transition-opacity bg-surface-bright/80 backdrop-blur-md p-3 rounded-lg border border-secondary/30 min-w-[120px] pointer-events-none z-50">
                <p className="text-secondary font-headline text-sm font-bold">{star.id}</p>
                <p className="text-[10px] text-on-surface-variant">Spectral: {star.spectral}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Control Bar */}
        <div className="absolute bottom-0 left-0 w-full p-6 flex justify-between items-end bg-gradient-to-t from-surface to-transparent">
          <div className="p-4 bg-surface-container-high/80 backdrop-blur-lg rounded-2xl border border-outline-variant/10">
            <p className="text-[10px] font-label text-slate-500 mb-2 uppercase">Observation Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
              <span className="text-xs text-on-surface">{telemetry.systemStatus}</span>
            </div>
          </div>
          <div className="flex gap-2">
            {[ZoomIn, ZoomOut, MyLocation].map((Icon, i) => (
              <button key={i} className="w-12 h-12 rounded-full bg-surface-bright/40 backdrop-blur-md border border-outline-variant/15 flex items-center justify-center text-on-surface hover:bg-secondary/20 hover:text-secondary transition-all">
                <Icon size={20} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div className="md:col-span-1 bg-surface-container-low p-6 rounded-3xl border border-outline-variant/10 flex flex-col gap-6">
          <h3 className="font-headline font-bold text-lg text-primary tracking-tight">Sky Filters</h3>
          <div className="flex flex-col gap-3">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => updateTelemetry({ skyFilter: filter.id })}
                className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                  telemetry.skyFilter === filter.id
                    ? 'bg-surface-bright/40 border-secondary/30 text-secondary'
                    : 'bg-surface-container-highest/40 border-outline-variant/10 text-on-surface-variant hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <filter.icon size={18} />
                  <span className="font-label text-xs uppercase tracking-wider">{filter.id}</span>
                </div>
                {telemetry.skyFilter === filter.id && <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#00e3fd]"></div>}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 lg:col-span-2 bg-surface-container-high p-8 rounded-3xl border border-outline-variant/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[60px] rounded-full"></div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-xs font-label text-slate-500 uppercase tracking-widest mb-1">Spectral Analysis</p>
                <h3 className="font-headline font-bold text-2xl text-on-surface">Hydrogen Alpha Density</h3>
              </div>
              <span className="px-3 py-1 bg-tertiary/10 text-tertiary border border-tertiary/20 rounded-full text-[10px] font-label uppercase">Anomalous Data</span>
            </div>
            <div className="mt-auto flex items-end gap-2 h-32">
              {[40, 65, 85, 45, 95, 70, 55, 30].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className="w-full bg-surface-bright rounded-t-lg bg-gradient-to-t from-primary/40 to-secondary/60"
                ></motion.div>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-4 mt-6 border-t border-outline-variant/10 pt-4">
              {[
                { label: 'TEMP', val: '32,000K' },
                { label: 'MASS', val: '12.4 M☉' },
                { label: 'LUM', val: '12k L☉' },
                { label: 'DIST', val: '228 ly' },
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <p className="text-[10px] font-label text-slate-500 mb-1">{stat.label}</p>
                  <p className="text-sm font-headline font-bold text-on-surface">{stat.val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-1 bg-gradient-to-br from-primary/20 to-secondary/20 p-8 rounded-3xl border border-outline-variant/15 flex flex-col justify-between">
          <div>
            <Flare className="text-secondary mb-4" size={32} />
            <h4 className="font-headline font-bold text-xl text-on-surface mb-2">The Archer</h4>
            <p className="text-sm text-on-surface-variant leading-relaxed">Representing the centaur Chiron, pointing his arrow toward Antares, the heart of the scorpion.</p>
          </div>
          <button className="mt-8 py-3 px-6 bg-surface-bright/40 backdrop-blur-md rounded-full border border-secondary/30 text-secondary font-label text-xs tracking-widest uppercase hover:bg-secondary hover:text-on-secondary transition-all">
            Full Lore Archive
          </button>
        </div>
      </section>
    </main>
  );
};

export default StarChart;
