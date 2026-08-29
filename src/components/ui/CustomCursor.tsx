'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');

  useEffect(() => {
    // Only enable on desktop
    if (window.innerWidth < 1024) {
      document.body.classList.remove('cursor-hide');
      return;
    }

    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener('mousemove', mouseMove);

    // Setup hover listeners
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === 'a' || target.tagName.toLowerCase() === 'button' || target.closest('a') || target.closest('button')) {
        setCursorVariant('hover');
      } else if (target.closest('[data-cursor="project"]')) {
        setCursorVariant('project');
      }
    };

    const handleMouseOut = () => {
      setCursorVariant('default');
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', mouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 6,
      y: mousePosition.y - 6,
      height: 12,
      width: 12,
      backgroundColor: 'rgba(245, 245, 245, 1)',
      border: '0px solid rgba(245, 245, 245, 0)',
      opacity: 1
    },
    hover: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      height: 48,
      width: 48,
      backgroundColor: 'rgba(132, 94, 247, 0.1)', // accent with opacity
      border: '1px solid rgba(132, 94, 247, 0.8)',
      opacity: 1
    },
    project: {
      x: mousePosition.x - 48,
      y: mousePosition.y - 48,
      height: 96,
      width: 96,
      backgroundColor: 'rgba(245, 245, 245, 1)',
      border: '0px solid rgba(245, 245, 245, 0)',
      mixBlendMode: 'difference' as const,
      opacity: 1
    }
  };

  // Hide entirely on smaller screens
  if (typeof window !== 'undefined' && window.innerWidth < 1024) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[100] flex items-center justify-center text-bg-primary overflow-hidden"
        variants={variants}
        animate={cursorVariant}
        transition={{
          type: 'spring',
          stiffness: 700,
          damping: 35,
          mass: 0.5
        }}
      >
        <motion.span
          className="text-xs font-bold tracking-widest whitespace-nowrap"
          animate={{ opacity: cursorVariant === 'project' ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          VIEW
        </motion.span>
      </motion.div>
    </>
  );
}