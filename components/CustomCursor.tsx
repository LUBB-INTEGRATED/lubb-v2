'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

type CursorMode = 'default' | 'pointer' | 'drag' | 'explore' | 'inspect';

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [onLightSurface, setOnLightSurface] = useState(false);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  const dotX = useSpring(mouseX, { stiffness: 700, damping: 42, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 42, mass: 0.2 });

  const ringX = useSpring(mouseX, { stiffness: 220, damping: 28, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 28, mass: 0.55 });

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

      setOnLightSurface(Boolean(target.closest('[data-surface="cream"]')));

      const cursorEl = target.closest<HTMLElement>('[data-cursor]');
      const customAttr = cursorEl?.getAttribute('data-cursor') as CursorMode | null;

      if (customAttr && ['drag', 'explore', 'inspect'].includes(customAttr)) {
        setMode(customAttr);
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

  const isReticle = mode === 'drag' || mode === 'explore' || mode === 'inspect';
  const reticleLabel =
    mode === 'drag' ? 'DRAG' : mode === 'explore' ? 'EXPLORE' : mode === 'inspect' ? 'OPEN' : '';

  return (
    <>
      {/* Precision Inner Dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden lg:block"
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !isReticle ? 1 : 0,
          scale: mode === 'pointer' ? 0.45 : 1,
        }}
        transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className={`-ml-1 -mt-1 h-2 w-2 rounded-full transition-colors duration-200 ${
            onLightSurface ? 'bg-[#101111]' : 'bg-[#A6824A]'
          }`}
        />
      </motion.div>

      {/* Trailing Optical Reticle Ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden lg:block"
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isReticle ? 1 : mode === 'pointer' ? 1.45 : 1,
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {isReticle ? (
          <div className="-ml-10 -mt-10 flex h-20 w-20 items-center justify-center rounded-full border border-[#A6824A]/85 bg-[#101111]/80 backdrop-blur-sm">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#E6E2DA]">
              {reticleLabel}
            </span>
          </div>
        ) : (
          <div
            className={`-ml-4 -mt-4 h-8 w-8 rounded-full border transition-colors duration-200 ${
              onLightSurface
                ? mode === 'pointer'
                  ? 'border-[#154230] bg-[#154230]/10'
                  : 'border-[#101111]/35'
                : mode === 'pointer'
                  ? 'border-[#A6824A] bg-[#154230]/20'
                  : 'border-[#A6824A]/45'
            }`}
          />
        )}
      </motion.div>
    </>
  );
}
