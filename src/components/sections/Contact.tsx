'use client';

import { motion } from 'framer-motion';

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-bg-secondary px-6 md:px-12 relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_bottom_right,_var(--accent)_0%,_transparent_50%)] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row gap-16 md:gap-24 justify-between items-start">
        <div className="w-full md:w-2/3">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter uppercase leading-[0.9] mb-8"
          >
            HAVE A PROJECT
            <br />
            <span className="text-text-secondary">IN MIND?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-text-secondary max-w-lg mb-16"
          >
            Let's make something great together. I'm currently open for new opportunities and freelance projects.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            href="mailto:hello@example.com"
            className="group relative inline-flex items-center gap-6"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-accent flex items-center justify-center text-white transition-transform group-hover:scale-95 duration-500 ease-out">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rotate-45 group-hover:rotate-0 transition-transform duration-500">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </div>
            <span className="text-3xl md:text-5xl font-bold tracking-tighter uppercase group-hover:text-accent transition-colors duration-300">
              Start A<br />Conversation
            </span>
          </motion.a>
        </div>

        <div className="w-full md:w-1/3 flex flex-col gap-12 pt-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-xs font-mono tracking-widest text-text-secondary mb-6 uppercase">
              [ Contact Details ]
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <a href="mailto:hello@example.com" className="text-xl md:text-2xl font-medium tracking-tight hover:text-accent transition-colors relative group inline-block">
                  hello@example.com
                  <span className="absolute left-0 bottom-0 w-full h-[1px] bg-accent/30 origin-right transition-transform group-hover:scale-x-0 group-hover:origin-right"></span>
                </a>
              </li>
              <li>
                <a href="#" className="text-xl md:text-2xl font-medium tracking-tight hover:text-accent transition-colors relative group inline-block">
                  LinkedIn
                  <span className="absolute left-0 bottom-0 w-full h-[1px] bg-accent/30 origin-right transition-transform group-hover:scale-x-0 group-hover:origin-right"></span>
                </a>
              </li>
              <li>
                <a href="#" className="text-xl md:text-2xl font-medium tracking-tight hover:text-accent transition-colors relative group inline-block">
                  GitHub
                  <span className="absolute left-0 bottom-0 w-full h-[1px] bg-accent/30 origin-right transition-transform group-hover:scale-x-0 group-hover:origin-right"></span>
                </a>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}