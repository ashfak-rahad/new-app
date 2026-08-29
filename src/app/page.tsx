import { Hero } from '@/components/sections/Hero';
import { ProjectShowcase } from '@/components/sections/ProjectShowcase';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectShowcase />
      <About />
      <Experience />
      <Contact />
    </>
  );
}