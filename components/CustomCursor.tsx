'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

type CursorMode = 'default' | 'pointer' | 'explore';

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  const dotX = useSpring(mouseX, { stiffness: 700, damping: 42, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 42, mass: 0.2 });

  const ringX = useSpring(mouseX, { stiffness: 240, damping: 28, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 240, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    if (!finePointer.matches) return;

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest<HTMLElement>('[data-cursor="explore"]');
      if (cursorEl) {
        setMode('explore');
      } else if (
        target.closest('a, button, input, select, textarea, [role="tab"], [role="button"]')
      ) {
        setMode('pointer');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReducedMotion, mouseX, mouseY]);

  if (prefersReducedMotion) return null;

  const isExplore = mode === 'explore';

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden lg:block"
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !isExplore ? 1 : 0,
          scale: mode === 'pointer' ? 0.5 : 1,
        }}
        transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="-ml-1 -mt-1 h-2 w-2 rounded-full bg-[#B06C7A]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden lg:block"
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isExplore ? 1 : mode === 'pointer' ? 1.45 : 1,
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      >
        {isExplore ? (
          <div className="-ml-9 -mt-9 flex h-[72px] w-[72px] items-center justify-center rounded-full border border-[#B06C7A]/80 bg-[#111112]/88 backdrop-blur-sm">
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#F4EFE8]">
              View
            </span>
          </div>
        ) : (
          <div
            className={`-ml-4 -mt-4 h-8 w-8 rounded-full border transition-colors duration-200 ${
              mode === 'pointer'
                ? 'border-[#B06C7A] bg-[#713B46]/15'
                : 'border-[#F4EFE8]/25'
            }`}
          />
        )}
      </motion.div>
    </>
  );
}
