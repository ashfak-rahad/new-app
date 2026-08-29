'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const experiences = [
  {
    year: '2024 — 2026',
    role: 'Senior Creative Developer',
    company: 'Studio Form',
    description: 'Led technical direction for high-end digital campaigns and interactive web experiences for luxury brands.'
  },
  {
    year: '2022 — 2024',
    role: 'Frontend Engineer',
    company: 'Nova Agency',
    description: 'Developed scalable React applications with complex animations and state management.'
  },
  {
    year: '2020 — 2022',
    role: 'UI/UX Designer',
    company: 'Freelance',
    description: 'Designed digital products and brand identities for early-stage startups and established businesses.'
  }
];

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  return (
    <section id="experience" className="py-24 md:py-32 bg-bg-primary px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase mb-4">
            Professional <span className="text-text-secondary">Journey</span>
          </h2>
          <div className="w-full h-px bg-white/10 mt-8 relative">
            <motion.div
              className="absolute top-0 left-0 h-full bg-accent"
              style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-12 md:gap-0" ref={ref}>
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group flex flex-col md:flex-row relative md:py-16 md:border-b md:border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors duration-500"
            >
              <div className="md:w-1/4 mb-4 md:mb-0">
                <span className="font-mono text-xs tracking-widest text-text-secondary group-hover:text-accent transition-colors duration-300">
                  {exp.year}
                </span>
              </div>
              <div className="md:w-3/4 flex flex-col md:flex-row md:items-start gap-4 md:gap-12">
                <div className="md:w-1/2">
                  <h3 className="text-2xl md:text-3xl font-bold tracking-tight uppercase group-hover:translate-x-2 transition-transform duration-300 ease-out">
                    {exp.role}
                  </h3>
                  <p className="text-lg text-text-secondary mt-1 tracking-widest uppercase text-xs">
                    {exp.company}
                  </p>
                </div>
                <div className="md:w-1/2 mt-2 md:mt-0 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-base text-text-secondary leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}