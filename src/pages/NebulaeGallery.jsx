import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Flare, Explore, Add } from '../components/Icons';

const NebulaeGallery = () => {
  const nebulae = [
    { name: 'Lagoon Nebula', id: 'M8 | NGC 6523', dist: '4,100 LY', type: 'H II Region', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxU36iL56BzJek-2PcOVMvF0VtmkMxYB-pskJqV76YXNrS-6LB6EwvtyWoMRzAeFJEKX64IXXq7szSJ9yLYxb2pTASukaLTt51fbUVYdIvjfwg7dCf3cx5S2z7krJCH96xMbgKsHzcg4mdX2HfsUxVTCSoZB-o7rbwv51wgn75_7gF1R4mdsSB7npLERB_oklfKr2FLUcUC78xUhEaLdncSO_XIA46cXk-BIVOSkjbXLYgorqymEdBqZXG4uid7BEqsighLOJvBRfh' },
    { name: 'Trifid Nebula', id: 'M20 | NGC 6514', rad: '21 LY', mag: '6.3', desc: 'A rare combination of an emission nebula, a reflection nebula, and an absorption nebula in one complex.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBlFw2MqnqwIzF4i4-bV9AsoQRq5uetIvAHWAonH6aY1gB2ulocB5PMJuYQgApyX7lj-JTlWZ6-wlrkuN7iO5FN4ppMlWHZpDRf8H5Ba-RSN3Eh0EBUZcyT8g2BGQuf8dwz4l_xAmPG_iG9XsztOzG9LZNQJ17AvJ6YRVfT4fGWJXYtqQotdxxb7_6SmiQpokZ6Sjkrk7swzGeAdy7R6H8Q1slk40TE5IGQpS7gUMciowBbiopUpyic0PZpxwX1L-7EFPTbC7E1PkX' }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <main className="pt-32 pb-24 px-8 md:px-24 min-h-screen relative overflow-hidden starfield-bg">
      {/* Ambient Nebula Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <header className="relative z-10 mb-20 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-highest border border-outline-variant/20 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
          <span className="text-[10px] uppercase tracking-[0.2em] font-headline text-secondary-fixed">Live Observation Active</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-headline font-bold tracking-tighter mb-6 leading-none"
        >
          Nebulae <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Gallery</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-on-surface-variant text-lg md:text-xl max-w-2xl leading-relaxed font-body font-light"
        >
          Venture into the heart of the Sagittarius Arm. Explore the cosmic nurseries where stars are born amidst swirling clouds of ionized hydrogen and stardust.
        </motion.p>
      </header>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-12 gap-6 relative z-10"
      >
        {/* Featured: Lagoon Nebula */}
        <motion.div variants={item} className="md:col-span-8 group relative overflow-hidden rounded-3xl h-[600px] holographic-border">
          <img src={nebulae[0].img} alt="Lagoon Nebula" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80"></div>
          <div className="absolute bottom-0 left-0 p-10 w-full transform transition-all duration-500 group-hover:translate-y-[-10px]">
            <div className="flex justify-between items-end">
              <div>
                <span className="font-headline text-secondary text-xs tracking-widest uppercase mb-2 block">{nebulae[0].id}</span>
                <h2 className="text-4xl font-headline font-bold text-white mb-4">{nebulae[0].name}</h2>
                <div className="flex gap-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <div className="text-xs font-label uppercase tracking-widest text-on-surface-variant">
                    <p className="text-primary-fixed-dim">Distance</p>
                    <p className="text-white text-sm font-medium">{nebulae[0].dist}</p>
                  </div>
                  <div className="text-xs font-label uppercase tracking-widest text-on-surface-variant">
                    <p className="text-primary-fixed-dim">Composition</p>
                    <p className="text-white text-sm font-medium">{nebulae[0].type}</p>
                  </div>
                </div>
              </div>
              <button className="w-14 h-14 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-[0_0_20px_rgba(0,227,253,0.4)] hover:scale-110 transition-transform">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Trifid Nebula */}
        <motion.div variants={item} className="md:col-span-4 group relative overflow-hidden rounded-3xl h-[600px] glass-panel border border-outline-variant/15">
          <img src={nebulae[1].img} alt="Trifid Nebula" className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface"></div>
          <div className="absolute bottom-0 left-0 p-8">
            <span className="font-headline text-tertiary text-xs tracking-widest uppercase mb-2 block">{nebulae[1].id}</span>
            <h2 className="text-3xl font-headline font-bold text-white mb-6">{nebulae[1].name}</h2>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-8 opacity-0 group-hover:opacity-100 transition-all duration-500 line-clamp-3">
              {nebulae[1].desc}
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-outline-variant/20">
              <div>
                <p className="text-[10px] font-label uppercase text-outline">Radius</p>
                <p className="text-white font-medium">{nebulae[1].rad}</p>
              </div>
              <div>
                <p className="text-[10px] font-label uppercase text-outline">Apparent Mag</p>
                <p className="text-white font-medium">{nebulae[1].mag}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bento Bottom Row */}
        <motion.div variants={item} className="md:col-span-3 group relative overflow-hidden rounded-3xl h-[350px] bg-surface-container-low border border-outline-variant/15 hover:border-secondary/50 transition-colors p-6 flex flex-col justify-between">
          <div>
            <Flare className="text-secondary mb-4" size={24} fill="currentColor" />
            <h3 className="text-xl font-headline font-bold text-white">Eagle Nebula</h3>
            <p className="text-xs text-on-surface-variant mt-2 font-body">Home to the iconic 'Pillars of Creation'</p>
          </div>
          <div className="mt-auto">
            <div className="w-full h-1 bg-surface-bright rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '70%' }}
                className="h-full bg-gradient-to-r from-primary to-secondary"
              ></motion.div>
            </div>
            <p className="text-[10px] font-label uppercase text-outline mt-2 tracking-widest">7,000 LY From Sol</p>
          </div>
        </motion.div>

        <motion.div variants={item} className="md:col-span-6 group relative overflow-hidden rounded-3xl h-[350px] holographic-border">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOxNqPI7bR7qLQsGw7OWMNHtp6najonE13_3m_y1FOUJQsGoIdTFTRCY30DfWpbBmYZaKSayIbmLjIyov6PpR-7IFA3_p7nTBGWw11WxlM7Crxz_IAv0v2F2wc8Vc3g7msfMC9xSCdc238L6hQLrrtXX95TIebumdJI9avSTnSjorIFptbcMGxQND3ORYkWZoSTHU6BjoNPyHT0i1rrYn-AF7eoWYybCvIMGFqeoVK2zLKVHWimG94djrF3pXYtl_Oyu1H4vQjzJzc" alt="Omega" className="absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:opacity-40" />
          <div className="absolute inset-0 bg-surface-container-lowest/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="text-center p-8">
              <h3 className="text-2xl font-headline font-bold text-white mb-4">Omega Nebula</h3>
              <p className="text-sm text-on-secondary-container max-w-sm mb-6">Also known as the Swan or Horseshoe Nebula, this is one of the brightest star-forming regions.</p>
              <button className="px-6 py-2 rounded-full border border-secondary text-secondary font-label text-xs uppercase tracking-widest hover:bg-secondary hover:text-on-secondary transition-all">Deep Analysis</button>
            </div>
          </div>
          <div className="absolute bottom-6 left-6 group-hover:opacity-0 transition-opacity">
            <h3 className="text-xl font-headline font-bold text-white">Omega Nebula</h3>
            <p className="text-xs text-secondary-dim font-label tracking-widest">M17 | NGC 6618</p>
          </div>
        </motion.div>

        <motion.div variants={item} className="md:col-span-3 group relative overflow-hidden rounded-3xl h-[350px] bg-surface-container-high border border-outline-variant/15 flex items-center justify-center">
          <div className="text-center group">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.6 }}
              className="w-16 h-16 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center mb-4 mx-auto"
            >
              <Add className="text-primary text-3xl" size={32} />
            </motion.div>
            <p className="text-xs font-label uppercase tracking-[0.2em] text-on-surface-variant">Request<br/>New Sector</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Positioning Data */}
      <section className="mt-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full"></div>
          <div className="relative glass-panel rounded-3xl p-10 border border-outline-variant/20 overflow-hidden">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center">
                <Explore className="text-secondary" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-headline font-bold text-white">Positioning Data</h3>
                <p className="text-xs text-outline font-label uppercase tracking-widest">Live Telemetry</p>
              </div>
            </div>
            <div className="space-y-6">
              {[
                { label: 'Right Ascension', val: '18h 03m 37s' },
                { label: 'Declination', val: '-24° 23\' 12"' },
                { label: 'Galactic Longitude', val: '6.0°' }
              ].map(data => (
                <div key={data.label} className="flex justify-between items-center py-4 border-b border-outline-variant/10">
                  <span className="text-sm text-on-surface-variant">{data.label}</span>
                  <span className="text-white font-headline font-medium">{data.val}</span>
                </div>
              ))}
            </div>
            <button className="mt-10 w-full py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-on-primary-container font-headline font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_30px_rgba(182,160,255,0.4)] transition-all">
              Sync With Telescope
            </button>
          </div>
        </motion.div>

        <div className="space-y-8">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-headline font-bold text-white leading-tight"
          >
            Beyond the Visible <br/><span className="text-secondary">Spectrum</span>
          </motion.h3>
          <p className="text-on-surface-variant leading-relaxed">
            Our sensors capture data across infrared, ultraviolet, and x-ray wavelengths to reveal structures hidden to the naked eye. Each image is a composite of thousands of light-years of photonic information.
          </p>
          <div className="flex flex-wrap gap-3">
            {['H-Alpha', 'O-III', 'S-II', 'Near-IR'].map(tag => (
              <span key={tag} className={`px-4 py-2 rounded-full text-xs font-label uppercase tracking-widest border ${tag === 'Near-IR' ? 'bg-secondary/10 text-secondary border-secondary/30' : 'bg-surface-container-highest text-on-surface border-outline-variant/30'}`}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default NebulaeGallery;
