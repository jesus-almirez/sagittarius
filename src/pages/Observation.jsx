import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Tune,
  AutoVideocam,
  ChevronLeft,
  ChevronRight,
  Visibility,
  AutoAwesome,
  CheckCircle,
  Lock,
  Fullscreen,
  Scan,
  Maximize,
  Minimize
} from '../components/Icons';

const Observation = () => {
  const [isInitializing, setIsInitializing] = useState(false);

  const handleInitialize = () => {
    setIsInitializing(true);
    setTimeout(() => setIsInitializing(false), 2000);
  };

  const observatories = [
    { name: 'MAUNA KEA V-1', loc: 'Hawaii, USA • 4,205m', active: true, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDl37Qi7jKMGbYedQwy0pdGy_HsuEN7fLpNek5_2Ikvi5X8st9QCE-Ob3YImuUj9Isv14mj0YtZnluzjYAXXvAK61yeqNFvDMovpzUvFRhjU12ByJ8bbQi9L7xgT1oxbl6N9uRLM1re8m_QSZQUkQB92C7QYgz1aTHBdQNvdePYkuOUggOeHTeNfeCCdNNqPxCAt2FzsFwZlI8wcDSHvpOXCUVx3a5mooxkTAjHLeCkUBT5oNYK5NYMR_on_ZYM2NKa9cwFRL6VZEQm' },
    { name: 'ATACAMA ARRAY', loc: 'Chile • 5,000m', locked: true, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzhHXQ_CAJABfXHU0KMumDTEDEYzzsfbBhMo_vQktvh0_Ne7X6G0c2KaDpBZyAKefIaOhhTTwSAPyFVcjGZCOEk3DH5AXSkqhe5NgLBF93aWr6chR8Dm_y-Azwn4QAz599VCmGErcW4NdnqTCo2r8K4xNGTi6HkanI3GtUzcqwSgwYYABDME1noRPxVmIx0DAccg89WtC6jcU-jWBhXJEq5qe6ADtOP-NzfC_ywhMKFwxNwg_dVxnbASPwCB99FTe-WSCf80Sa1ZzL' },
    { name: 'ORBITAL HUB-9', loc: 'LEO • Sector G', locked: true, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiBToCtxp4evX5r68pT0pIYCHWt8ryn-m64euMghfnjL3xVS0JdmKiuBF-SdpEjorN4jd18U7hvcuunXOHats-JUip4RZw_HqiM4IBdgZlvOG_GBXngAWoOW26sdqgGWfqL7mZOoxSWI11jF7f4sDpl1b3gCbVuy261Qwlh4eKjaMd-yl0PMYpx6fFA4trU6rPTtLRTpTwc0pyOtGAoz5GCFrZyrtRzm2myYr7golKqVI34ZvHvSXtDBTizgoV5liod-UKd8n7Feay' }
  ];

  return (
    <main className="pt-24 pb-12 px-8 max-w-[1400px] mx-auto grid grid-cols-12 gap-8">
      <section className="col-span-12 mb-8">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-headline text-display-lg text-6xl font-bold tracking-tight text-on-surface mb-2"
        >
          Observation <span className="text-transparent bg-clip-text nebula-gradient">Portal</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-on-surface-variant font-body text-lg max-w-2xl"
        >
          Remotely command high-altitude optical arrays. Schedule your capture window and tune parameters for deep-space luminosity.
        </motion.p>
      </section>

      <section className="col-span-12 lg:col-span-8 flex flex-col gap-4">
        <div className="glass-panel rounded-xl overflow-hidden relative aspect-video group">
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 10, ease: "linear" }}
            className="w-full h-full object-cover opacity-80"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpTllB5jGDokOX0Njd3GzrrDdVah2vPtf80mfhKayQaPIGMVVp8pHaDnBERfUjb5DP7OHThJehPVNAqgaa0OaRyMLrNap80HUuqzzrZ5xslGXAoC5Z02fsey9xCCA5ZkE_yJ31Pz6udGItQL_DWErjLe7-m2M6U028G1HB2mqty0FhJcROOQAiTQhVJvKOsOE9qyF_9U3AUbcvpZ66dKqagEFTY8KMXkBRY8oSmmjcgTNLNPJLRdbZ3owgVyL1cLxqNgN9DI-iSpu3"
          />

          {/* Scanning HUD Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 w-full h-[2px] bg-secondary shadow-[0_0_15px_#00e3fd] opacity-30"
            ></motion.div>
            <div className="absolute inset-0 bg-black/10 hologram-scanline opacity-10"></div>
          </div>

          <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
            <div className="flex justify-between items-start">
              <div className="bg-surface-container-lowest/80 backdrop-blur-md px-4 py-2 rounded-lg border border-outline-variant/20">
                <div className="flex items-center gap-2 text-secondary">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                  <span className="font-label text-[10px] tracking-widest uppercase">Live Feed: Atacama Array-4</span>
                </div>
                <div className="text-on-surface font-label text-[12px] mt-1">RA: 18h 55m 01s | DEC: -30° 28' 42"</div>
              </div>
              <div className="flex gap-2">
                {[Scan, Maximize].map((Icon, i) => (
                  <button key={i} className="bg-surface-container-lowest/80 backdrop-blur-md p-2 rounded-lg border border-outline-variant/20 text-on-surface pointer-events-auto hover:text-secondary transition-colors">
                    <Icon size={20} />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-between items-end">
              <div className="flex gap-8">
                {[{ l: 'Temp', v: '-14.2°C' }, { l: 'Seeing', v: '0.82"', c: 'text-secondary' }].map(s => (
                  <div key={s.l}>
                    <div className="text-on-surface-variant font-label text-[10px] uppercase">{s.l}</div>
                    <div className={`${s.c || 'text-on-surface'} font-headline font-bold text-xl`}>{s.v}</div>
                  </div>
                ))}
              </div>
              <div className="text-right">
                <div className="text-on-surface-variant font-label text-[10px] uppercase">Exposure Remaining</div>
                <div className="text-primary font-headline font-bold text-xl">02:44:12</div>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel p-8 rounded-2xl">
          <h3 className="font-headline text-xl font-bold mb-6 text-on-surface flex items-center gap-3">
            <Tune className="text-primary" size={24} />
            Capture Parameters
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2 group">
              <label className="font-label text-xs tracking-widest uppercase text-on-surface-variant group-focus-within:text-secondary transition-colors">Exposure Time (Seconds)</label>
              <div className="relative">
                <input className="w-full bg-transparent border-0 border-b border-outline-variant py-3 px-0 focus:ring-0 focus:border-secondary transition-all text-on-surface placeholder:text-outline font-headline text-lg" placeholder="300" type="number" />
                <motion.div initial={{ width: 0 }} whileFocus={{ width: '100%' }} className="absolute bottom-0 left-0 h-[2px] bg-secondary"></motion.div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="font-label text-xs tracking-widest uppercase text-on-surface-variant">Filter Selection</label>
              <div className="relative">
                <select className="w-full bg-transparent border-0 border-b border-outline-variant py-3 px-0 focus:ring-0 focus:border-secondary transition-all text-on-surface font-headline text-lg appearance-none cursor-pointer">
                  {['H-Alpha (656nm)', 'OIII (501nm)', 'SII (672nm)', 'Luminance'].map(f => (
                    <option key={f} className="bg-surface-container">{f}</option>
                  ))}
                </select>
                <div className="absolute right-0 top-3 pointer-events-none text-outline">
                  <ChevronRight size={20} className="rotate-90" />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="font-label text-xs tracking-widest uppercase text-on-surface-variant">Binning Mode</label>
              <div className="flex gap-3 pt-2">
                {['1X1', '2X2', '4X4'].map(mode => (
                  <button key={mode} className={`px-4 py-2 rounded-full border text-xs font-label tracking-widest transition-all ${mode === '2X2' ? 'border-secondary text-secondary bg-secondary/10' : 'border-outline-variant hover:border-primary hover:text-primary'}`}>
                    {mode}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="font-label text-xs tracking-widest uppercase text-on-surface-variant">Tracking Precision</label>
              <input className="w-full h-1 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-secondary" type="range" />
              <div className="flex justify-between text-[10px] font-label text-outline uppercase tracking-wider">
                <span>Standard</span>
                <span>Sidereal Pro</span>
              </div>
            </div>
          </div>
          <div className="mt-10 flex justify-end">
            <button
              onClick={handleInitialize}
              className="relative nebula-gradient text-on-primary-fixed px-10 py-4 rounded-full font-headline font-bold uppercase tracking-widest text-sm hover:scale-105 transition-transform flex items-center gap-3 shadow-[0_0_30px_rgba(182,160,255,0.3)]"
            >
              <AnimatePresence mode="wait">
                {isInitializing ? (
                  <motion.div key="init" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-on-primary-fixed border-t-transparent rounded-full animate-spin"></div>
                    Array Synchronizing...
                  </motion.div>
                ) : (
                  <motion.div key="ready" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                    Initialize Array
                    <AutoVideocam size={20} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </section>

      <section className="col-span-12 lg:col-span-4 flex flex-col gap-6">
        <div className="glass-panel p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline font-bold text-on-surface uppercase tracking-widest text-sm">Schedule Slot</h3>
            <div className="flex gap-2">
              <ChevronLeft size={20} className="text-outline cursor-pointer hover:text-on-surface" />
              <ChevronRight size={20} className="text-outline cursor-pointer hover:text-on-surface" />
            </div>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center mb-4">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => <div key={d} className="text-[10px] font-label text-outline uppercase">{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className={`aspect-square flex items-center justify-center rounded-lg text-xs font-label cursor-pointer transition-colors ${i === 9 ? 'bg-secondary/20 border border-secondary/50 text-secondary font-bold' : 'bg-surface-container text-on-surface-variant hover:bg-surface-bright'}`}>
                {i + 1}
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-outline-variant/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Visibility className="text-secondary" size={16} />
                <span className="text-xs font-label tracking-widest uppercase text-on-surface">Peak Seeing Rating</span>
              </div>
              <span className="text-secondary font-headline font-bold">9.8/10</span>
            </div>
            <div className="h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: '98%' }} className="h-full bg-secondary shadow-[0_0_8px_#00e3fd]"></motion.div>
            </div>
            <p className="text-[10px] text-outline font-body leading-relaxed italic">
              Atmospheric turbulence is projected to be minimal. Perfect for high-resolution planetary imaging.
            </p>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="font-headline font-bold text-on-surface uppercase tracking-widest text-sm mb-4">Available Observatories</h3>
          <div className="space-y-3">
            {observatories.map(obs => (
              <div key={obs.name} className={`p-3 rounded-xl border flex items-center gap-4 cursor-pointer transition-all group ${obs.active ? 'bg-surface-bright/40 border-primary/20' : 'bg-surface-container/40 border-transparent hover:border-outline-variant'}`}>
                <div className={`w-12 h-12 rounded-lg overflow-hidden bg-slate-900 ${obs.locked ? 'opacity-50' : ''}`}>
                  <img src={obs.img} alt={obs.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className={`text-sm font-headline font-bold transition-colors ${obs.active ? 'text-on-surface group-hover:text-primary' : 'text-on-surface-variant'}`}>{obs.name}</div>
                  <div className="text-[10px] text-outline font-label uppercase">{obs.loc}</div>
                </div>
                <div className="ml-auto">
                  {obs.locked ? <Lock size={16} className="text-outline/30" /> : <CheckCircle size={16} className="text-primary" fill="currentColor" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl bg-gradient-to-br from-tertiary/10 to-transparent">
          <div className="flex items-center gap-3 mb-4">
            <AutoAwesome className="text-tertiary" size={20} fill="currentColor" />
            <h3 className="font-headline font-bold text-on-surface uppercase tracking-widest text-sm">Recent Captures</h3>
          </div>
          <div className="space-y-4">
            {['Messier 31 (Andromeda)', 'Pillars of Creation', 'Jupiter (Red Spot)'].map((cap, i) => (
              <div key={cap} className="flex justify-between items-center text-xs">
                <span className="font-body text-on-surface-variant">{cap}</span>
                <span className="font-label text-outline">{i === 0 ? '2h ago' : i === 1 ? 'Yesterday' : '3d ago'}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Observation;
