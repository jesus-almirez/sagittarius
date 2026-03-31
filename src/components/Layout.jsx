import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTelemetry } from '../TelemetryContext';
import {
  RocketLaunch,
  AutoAwesome,
  Flare,
  HistoryEdu,
  Collections,
  AccountCircle,
  Menu
} from './Icons';

const TopAppBar = () => {
  const { telemetry } = useTelemetry();
  const location = useLocation();

  const navItems = [
    { name: 'Star Chart', path: '/star-chart' },
    { name: 'Nebulae', path: '/nebulae' },
    { name: 'Coordinates', path: '/coordinates' },
    { name: 'Observation', path: '/observation' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-slate-950/60 backdrop-blur-xl border-b border-outline-variant/15 shadow-[0_0_40px_rgba(126,81,255,0.08)]">
      <div className="flex justify-between items-center px-8 py-4 max-w-full">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary font-headline">
            Sagittarius
          </Link>
          <nav className="hidden md:flex gap-8 font-headline tracking-tight text-sm uppercase">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`transition-colors hover:text-white ${
                  location.pathname === item.path ? 'text-secondary border-b-2 border-secondary pb-1' : 'text-slate-400'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full border border-outline-variant/30 bg-surface-container-low/50">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            <span className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
              {telemetry.sector}
            </span>
          </div>
          <button className="p-2 rounded-full hover:bg-white/5 transition-all text-violet-300">
            <AccountCircle size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

const SideNavBar = () => {
  const location = useLocation();
  const navItems = [
    { name: 'Home', path: '/', icon: RocketLaunch },
    { name: 'Constellations', path: '/star-chart', icon: AutoAwesome },
    { name: 'Deep Space', path: '/nebulae', icon: Flare },
    { name: 'History', path: '/coordinates', icon: HistoryEdu },
    { name: 'Gallery', path: '/observation', icon: Collections },
  ];

  return (
    <aside className="fixed right-0 top-1/2 -translate-y-1/2 h-fit rounded-l-3xl border-l border-outline-variant/15 bg-surface-container-low/80 backdrop-blur-2xl shadow-2xl shadow-indigo-900/20 flex flex-col gap-6 py-10 px-4 w-20 hover:w-64 transition-all duration-500 overflow-hidden group z-40">
      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-4 px-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex-shrink-0 flex items-center justify-center">
            <RocketLaunch className="text-surface-dim" size={20} fill="currentColor" />
          </div>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            <p className="text-white font-black text-sm uppercase">Astral Prism</p>
            <p className="text-secondary text-[10px] tracking-widest font-label uppercase">Sector 7G</p>
          </div>
        </div>
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-6 p-3 rounded-lg transition-all hover:translate-x-[-4px] ${
                location.pathname === item.path
                  ? 'text-white bg-gradient-to-r from-primary/20 to-transparent border-r-2 border-secondary'
                  : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <item.icon size={24} />
              <span className="font-label tracking-widest text-xs uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {item.name}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
};

const Footer = () => {
  const { telemetry } = useTelemetry();
  return (
    <footer className="w-full py-12 bg-surface flex flex-col items-center justify-center gap-4 text-center border-t border-outline-variant/10 bg-gradient-to-t from-surface-container-low to-transparent">
      <div className="font-label text-[10px] tracking-widest uppercase text-slate-500">
        © 2024 Astral Prism Observatory • {telemetry.coordinates.ra} | {telemetry.coordinates.dec}
      </div>
      <nav className="flex gap-8">
        {['Telemetry', 'Privacy', 'Star Registry'].map(link => (
          <a key={link} href="#" className="text-slate-600 hover:text-white transition-colors duration-500 font-label text-[10px] tracking-widest uppercase">
            {link}
          </a>
        ))}
      </nav>
    </footer>
  );
};

const Layout = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-surface text-on-surface selection:bg-primary/30">
      <TopAppBar />
      <SideNavBar />
      <main className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
