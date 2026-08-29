'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const skills = [
  {
    category: "Design",
    items: ["UI/UX Design", "Visual Design", "Motion Design", "Design Systems", "Prototyping"]
  },
  {
    category: "Development",
    items: ["React & Next.js", "TypeScript", "three.js & WebGL", "Tailwind CSS", "Creative Coding"]
  },
  {
    category: "Tools",
    items: ["Framer Motion", "GSAP", "Figma", "After Effects", "Spline"]
  }
];

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section id="about" className="py-24 md:py-32 bg-bg-secondary px-6 md:px-12 relative overflow-hidden" ref={containerRef}>
      {/* Visual noise/grain overlay could go here */}

      <div className="max-w-7xl mx-auto">
        <motion.div style={{ y: textY }} className="mb-24">
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tighter uppercase leading-[0.9] text-stroke opacity-30 hover:opacity-100 transition-opacity duration-700">
            I DON'T JUST<br />
            BUILD WEBSITES.<br />
            I BUILD <span className="text-accent/50 hover:text-accent transition-colors" style={{ WebkitTextStroke: '0px' }}>EXPERIENCES.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-12 lg:gap-24 items-start">
          <div className="md:col-span-5 relative">
            <div className="aspect-[3/4] w-full max-w-sm overflow-hidden bg-bg-primary relative grayscale hover:grayscale-0 transition-all duration-700">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1288&auto=format&fit=crop"
                alt="Portrait"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border border-white/10 m-4 pointer-events-none"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 lg:-right-12 bg-accent text-white p-6 md:p-8 flex items-center justify-center pointer-events-none origin-bottom-right group hover:scale-105 transition-transform duration-500">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 md:w-24 md:h-24 relative uppercase text-[10px] md:text-xs font-mono font-bold tracking-widest"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                  <text>
                    <textPath href="#circlePath" startOffset="0%">
                      AVAILABLE FOR HIRE • 2026 •
                    </textPath>
                  </text>
                </svg>
              </motion.div>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col gap-12 mt-8 md:mt-0">
            <div className="space-y-6 text-lg md:text-xl text-text-secondary leading-relaxed">
              <p>
                Based in <strong className="text-text-primary">Bangladesh</strong>, I bridge the gap between design and engineering. My approach is rooted in the belief that digital experiences should be functional, beautiful, and memorable.
              </p>
              <p>
                With over {new Date().getFullYear() - 2020} years of experience working with startups and global brands, I focus on crafting premium digital products that stand out in an increasingly crowded internet.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 mt-12">
              {skills.map((skillGroup, idx) => (
                <div key={idx} className={idx === 2 ? "sm:col-span-2" : ""}>
                  <h3 className="text-xs font-mono tracking-widest uppercase mb-6 text-accent">
                    [ // {skillGroup.category} ]
                  </h3>
                  <ul className="space-y-3">
                    {skillGroup.items.map((item, id) => (
                      <li key={id} className="text-lg md:text-xl font-bold tracking-tight uppercase group relative inline-block">
                        <span className="relative z-10 transition-colors duration-300 group-hover:text-bg-primary">{item}</span>
                        <span className="absolute bottom-0 left-0 w-full h-0 bg-accent -z-0 transition-all duration-300 group-hover:h-full"></span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}