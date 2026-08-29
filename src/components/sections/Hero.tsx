'use client';

import { motion } from 'framer-motion';

export function Hero() {
  const headline = "DESIGNING\nDIGITAL EXPERIENCES\nTHAT MATTER.";
  const lines = headline.split('\n');

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32 pb-16 overflow-hidden">
      {/* Background element */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--accent)_0%,_transparent_70%)] blur-[120px] scale-150 transform translate-y-1/4"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
          </div>
          <span className="text-xs uppercase tracking-widest font-medium text-text-secondary">
            Available for selected projects
          </span>
        </motion.div>

        {/* Cinematic Headline Reveal */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tighter leading-[0.85] uppercase mb-10">
          {lines.map((line, lineIndex) => (
            <div key={lineIndex} className="overflow-hidden">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1.2,
                  delay: 0.5 + lineIndex * 0.15,
                  ease: [0.76, 0, 0.24, 1],
                }}
                className={lineIndex === 2 ? "text-accent" : ""}
              >
                {line}
              </motion.div>
            </div>
          ))}
        </h1>

        {/* Sub-description */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-24 items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-text-secondary max-w-md leading-relaxed"
          >
            I'm a multidisciplinary designer/developer focused on creating digital products, visual identities, and interactive experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#work" className="group relative px-8 py-4 bg-text-primary text-bg-primary font-medium uppercase tracking-widest text-xs flex items-center justify-center gap-2 overflow-hidden rounded-full transition-transform hover:scale-105 duration-300">
              <span className="relative z-10">View Selected Work</span>
            </a>
            <a href="#contact" className="px-8 py-4 border border-white/10 hover:border-white/30 text-text-primary rounded-full font-medium uppercase tracking-widest text-xs flex items-center justify-center transition-all duration-300 hover:bg-white/5">
              Let's Talk
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-10 left-6 md:left-12 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-16 bg-white/10 overflow-hidden relative">
          <motion.div
            className="w-full h-full bg-accent origin-top"
            animate={{
              scaleY: [0, 1, 0],
              y: ["-100%", "0%", "100%"]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
        <span className="text-[10px] uppercase tracking-widest text-text-secondary rotate-180" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
      </motion.div>
    </section>
  );
}