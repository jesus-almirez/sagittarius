import React from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowForward } from '../components/Icons';
import { Link } from 'react-router-dom';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-screen"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1464802686167-b939a67a0621?q=80&w=2000')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/60 to-surface"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center relative z-10"
      >
        <div className="space-y-8 max-w-2xl">
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-outline-variant/30 bg-surface-container-low/50 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            <span className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">Live Observation: Sector 18H</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-headline text-6xl md:text-8xl font-bold tracking-tighter leading-none"
          >
            Witness the <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Archers Heart.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-on-surface-variant text-lg max-w-lg leading-relaxed font-light"
          >
            Journey into the galactic center of the Sagittarius constellation. Explore massive star clusters, luminous nebulae, and the ancient echoes of deep space telemetry.
          </motion.p>

          {/* Stellar Search */}
          <motion.div
            variants={itemVariants}
            className="relative max-w-md group"
          >
            <div className="absolute -inset-1 nebula-gradient opacity-20 blur-lg group-focus-within:opacity-50 transition-opacity"></div>
            <div className="relative flex items-center bg-surface-container-highest/80 backdrop-blur-xl border border-outline-variant/30 rounded-full px-6 py-4">
              <Search className="text-secondary mr-3" size={20} />
              <input
                className="bg-transparent border-none focus:outline-none focus:ring-0 text-white placeholder-slate-500 w-full font-label text-sm uppercase tracking-widest"
                placeholder="Stellar Search..."
                type="text"
              />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-6 pt-4">
            <Link to="/star-chart">
              <button className="nebula-gradient px-8 py-4 rounded-full text-on-primary-container font-headline font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform flex items-center gap-2 group shadow-xl shadow-primary/20">
                Begin Voyage
                <ArrowForward className="group-hover:translate-x-1 transition-transform" size={16} />
              </button>
            </Link>
            <Link to="/coordinates">
              <button className="px-8 py-4 rounded-full border border-outline-variant/40 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all font-headline font-bold uppercase tracking-widest text-xs">
                Coordinates
              </button>
            </Link>
          </motion.div>
        </div>

        {/* Holographic Constellation Asset */}
        <motion.div
          variants={itemVariants}
          className="relative flex justify-center items-center h-[500px]"
        >
          <div className="absolute w-96 h-96 rounded-full border border-secondary/10 animate-orbit"></div>
          <div className="absolute w-[450px] h-[450px] rounded-full border border-primary/5 rotate-45"></div>
          <div className="relative z-20 w-full h-full flex items-center justify-center">
            <motion.div
              animate={{
                rotate: [0, 5, 0, -5, 0],
                y: [0, -10, 0, 10, 0]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full bg-center bg-no-repeat bg-contain filter drop-shadow-[0_0_30px_rgba(0,227,253,0.4)]"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBXTb2iWahOCIP9YMlKT8h4g1HHCfKQKi7IDhBWdlHfUVSIkKtO2CIGBbXpIFQ_3aSs1GASbLsNXTocZs1iKBn0VTAjtZps6OBJBM42Ozxvk31y4b_bK1sR3YHiF-ODAhmFGVq6h7wBT7i4aoFsuwoTWq7Y_6joM4Uke445Ogcx8zAzYxQ7R85q-xAywL-vEGSHwa85ldQbyvGxi_xSsdHCVCTgxWP4EgEJcq62uGKUcfCqUPM41FmCseqHfhPIY0zpehZjD23I2dI1')" }}
            ></motion.div>
          </div>
          {/* Decorative HUD elements */}
          <div className="absolute top-0 right-0 p-4 font-label text-[10px] text-secondary tracking-widest flex flex-col items-end gap-1 opacity-50">
            <span>RA 19H 11M 13S</span>
            <span>DEC -25° 44' 22"</span>
            <div className="w-24 h-px bg-secondary/30 mt-2"></div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Home;
