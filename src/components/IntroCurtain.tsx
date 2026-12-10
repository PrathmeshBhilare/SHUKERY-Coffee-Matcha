import React, { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';

interface IntroCurtainProps {
  onDone?: () => void;
}

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ onDone }) => {
  const [visible, setVisible] = useState(true);
  const curtainRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setVisible(false);
      onDone?.();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
          onDone?.();
        },
      });

      tl.fromTo(
        badgeRef.current,
        { yPercent: 35, opacity: 0, scale: 0.94 },
        { yPercent: 0, opacity: 1, scale: 1, duration: 0.28, ease: 'power3.out' }
      )
        .fromTo(
          subRef.current,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.22, ease: 'power2.out' },
          '-=0.14'
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.32, ease: 'power2.inOut' },
          '-=0.18'
        )
        .to(
          [badgeRef.current, subRef.current, lineRef.current],
          { y: -18, opacity: 0, duration: 0.22, ease: 'power2.in' },
          '+=0.08'
        )
        .to(
          curtainRef.current,
          { yPercent: -100, duration: 0.45, ease: 'power4.inOut' },
          '-=0.08'
        );
    }, curtainRef);

    return () => ctx.revert();
  }, [onDone]);

  if (!visible) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 bg-shukery-espresso flex flex-col items-center justify-center px-6 pointer-events-none select-none"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-3 bg-shukery-yellow text-shukery-espresso px-6 py-2.5 rounded-full shadow-lg"
        >
          <span className="font-wordmark text-2xl sm:text-3xl tracking-tight">
            SHUKERY
          </span>
        </div>

        <p
          ref={subRef}
          className="font-editorial text-[11px] sm:text-xs font-bold tracking-[0.28em] uppercase text-shukery-cream/80"
        >
          18 AVENUE DE L&apos;OPÉRA · PARIS
        </p>

        <div className="w-36 h-[2px] bg-white/15 rounded-full overflow-hidden mt-1">
          <div
            ref={lineRef}
            className="w-full h-full bg-shukery-yellow origin-left"
          />
        </div>
      </div>
    </div>
  );
};
