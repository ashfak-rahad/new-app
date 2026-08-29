'use client';

import { motion } from 'framer-motion';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-bg-primary px-6 md:px-12 py-12 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-bold tracking-tight text-xl uppercase">YOUR NAME</span>
          <span className="font-mono text-xs tracking-widest text-text-secondary uppercase">
            © {new Date().getFullYear()} All Rights Reserved
          </span>
        </div>

        <div className="flex items-center gap-8">
          <a href="#" className="text-xs font-mono uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors">
            Twitter
          </a>
          <a href="#" className="text-xs font-mono uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors">
            Instagram
          </a>
          <a href="#" className="text-xs font-mono uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors">
            Dribbble
          </a>
        </div>

        <button
          onClick={scrollToTop}
          className="group flex flex-col items-center gap-2 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-secondary group-hover:text-accent transition-colors group-hover:-translate-y-1 duration-300">
              <path d="M12 19V5M5 12l7-7 7 7"/>
            </svg>
          </div>
          <span className="text-[10px] tracking-widest uppercase text-text-secondary group-hover:text-accent font-mono transition-colors">Top</span>
        </button>
      </div>
    </footer>
  );
}