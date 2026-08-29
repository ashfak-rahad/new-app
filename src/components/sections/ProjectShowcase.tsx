'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const projects = [
  {
    id: '01',
    title: 'NOVA',
    category: 'Digital Product',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
  },
  {
    id: '02',
    title: 'MONO',
    category: 'Brand Identity',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop',
  },
  {
    id: '03',
    title: 'AURA',
    category: 'Creative Development',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop',
  },
  {
    id: '04',
    title: 'FORM',
    category: 'Interactive Experience',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1655720406859-9f7ce152cc5a?q=80&w=2487&auto=format&fit=crop',
  }
];

export function ProjectShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="work" className="py-24 px-6 md:px-12 bg-bg-primary relative" ref={containerRef}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-3xl md:text-5xl font-bold tracking-tighter uppercase"
          >
            Selected <span className="text-text-secondary">Work</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xs uppercase tracking-widest text-text-secondary max-w-[200px] text-right hidden md:block"
          >
            A collection of curated digital experiences
          </motion.p>
        </div>

        <div className="flex flex-col gap-24">
          {projects.map((project, index) => (
            <ProjectItem key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectItem({ project, index }: { project: typeof projects[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
      className="group flex flex-col gap-6"
    >
      <div
        className="relative aspect-[4/3] md:aspect-[16/9] overflow-hidden bg-bg-secondary w-full"
        data-cursor="project"
      >
        <motion.div className="w-full h-[120%] -top-[10%] relative" style={{ y }}>
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-1000 ease-[0.33,1,0.68,1] group-hover:scale-105"
            sizes="(max-w-768px) 100vw, 80vw"
          />
        </motion.div>

        {/* Overlay hover effect */}
        <div className="absolute inset-0 bg-bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      </div>

      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="flex items-start gap-4 md:gap-8">
          <span className="text-sm md:text-base font-mono text-text-secondary mt-1 group-hover:text-accent transition-colors duration-500">
            {project.id}
          </span>
          <div>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase mb-2 relative inline-block">
              {project.title}
            </h3>
            <p className="text-sm md:text-base text-text-secondary uppercase tracking-widest relative z-10 transition-transform duration-500 group-hover:translate-x-2">
              {project.category} / {project.year}
            </p>
          </div>
        </div>
        <div className="hidden md:flex opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500 items-center justify-center w-12 h-12 rounded-full border border-accent text-accent">
          <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-500" />
        </div>
      </div>
    </motion.div>
  );
}