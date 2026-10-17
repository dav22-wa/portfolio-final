import React, { useEffect, useState, useRef, useCallback } from 'react';

type HoverState = 'default' | 'pointer' | 'card' | 'text' | 'hidden';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function CustomCursor() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [hoverState, setHoverState] = useState<HoverState>('default');
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  // Position refs for smooth 60fps / 120fps animation without React re-render lag
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const animFrameId = useRef<number | null>(null);
  const prefersReducedMotion = useRef(false);

  // Check device capabilities (pointer: fine, touch support, reduced-motion)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedMotion.current = motionQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion.current = e.matches;
    };
    motionQuery.addEventListener('change', handleMotionChange);

    // Only enable custom cursor for desktops / fine pointer devices
    if (hasFinePointer && !isTouch) {
      setIsEnabled(true);
      document.body.classList.add('custom-cursor-active');
    }

    return () => {
      document.body.classList.remove('custom-cursor-active');
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  // Smooth lerp loop for the outer ring (inspired by KPLC trailing ring)
  const animate = useCallback(() => {
    if (!ringRef.current || !dotRef.current) return;

    if (prefersReducedMotion.current) {
      ringPos.current.x = mousePos.current.x;
      ringPos.current.y = mousePos.current.y;
    } else {
      // Lerp ring towards mouse position (0.22 factor provides fluid, responsive trailing)
      const lerp = 0.22;
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * lerp;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * lerp;
    }

    // Direct hardware-accelerated transform
    dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0) translate(-50%, -50%)`;
    ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;

    animFrameId.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (!isEnabled) return;

    animFrameId.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }
    };
  }, [isEnabled, animate]);

  // Event listeners for tracking, hovering, clicking, and window focus
  useEffect(() => {
    if (!isEnabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (!isVisible) {
        setIsVisible(true);
        // Snap ring immediately on initial entry
        ringPos.current.x = e.clientX;
        ringPos.current.y = e.clientY;
      }

      // Detect hover target
      const target = e.target as HTMLElement | null;
      if (!target) {
        setHoverState('default');
        return;
      }

      // Check for text inputs
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        setHoverState('text');
        return;
      }

      // Check for clickable card elements (articles, project cards, large clickables)
      const isCard = target.closest('article, [data-cursor="card"]');
      if (isCard) {
        setHoverState('card');
        return;
      }

      // Check for standard interactive elements (links, buttons, cursor-pointer)
      const isInteractive = target.closest(
        'a, button, [role="button"], input[type="submit"], input[type="button"], .cursor-pointer, [data-cursor="pointer"]'
      );
      if (isInteractive) {
        setHoverState('pointer');
        return;
      }

      setHoverState('default');
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsMouseDown(true);

      // Trigger Kenya Power-inspired expanding ripple
      const newRipple: Ripple = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };

      setRipples((prev) => [...prev.slice(-3), newRipple]);

      // Automatically clean up ripple after animation
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 600);
    };

    const handleMouseUp = () => {
      setIsMouseDown(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setHoverState('default');
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isEnabled, isVisible]);

  if (!isEnabled) return null;

  // Compute ring dimensions and visual styling based on contextual hover
  let ringSize = 30; // base Kenya Power size (30px)
  let ringBorderColor = 'rgba(0, 168, 255, 0.7)'; // signature #00a8ff
  let ringBg = 'rgba(0, 168, 255, 0.04)';
  let dotSize = 8; // base center dot (8px)
  let dotColor = '#00a8ff';
  let dotOpacity = 1;

  if (hoverState === 'pointer') {
    ringSize = 46;
    ringBorderColor = '#38bdf8';
    ringBg = 'rgba(0, 168, 255, 0.12)';
    dotSize = 6;
    dotColor = '#ffffff';
  } else if (hoverState === 'card') {
    ringSize = 54;
    ringBorderColor = 'rgba(56, 189, 248, 0.85)';
    ringBg = 'rgba(0, 168, 255, 0.08)';
    dotSize = 6;
    dotColor = '#00a8ff';
  } else if (hoverState === 'text') {
    ringSize = 18;
    ringBorderColor = 'rgba(255, 255, 255, 0.35)';
    ringBg = 'transparent';
    dotSize = 4;
    dotColor = '#ffffff';
    dotOpacity = 0.5;
  }

  // Scale down on mouse down for tactile pressed feedback
  const ringScale = isMouseDown ? 0.85 : 1;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 1. Outer Ring (Trails pointer smoothly, scales contextually) */}
      <div
        ref={ringRef}
        style={{
          width: `${ringSize}px`,
          height: `${ringSize}px`,
          borderColor: ringBorderColor,
          backgroundColor: ringBg,
          opacity: isVisible ? 1 : 0,
          transform: `scale(${ringScale})`,
          transition: 'width 0.22s ease-out, height 0.22s ease-out, border-color 0.2s ease, background-color 0.2s ease, opacity 0.2s ease, transform 0.15s ease',
        }}
        className="fixed top-0 left-0 rounded-full border-[1.5px] shadow-[0_0_12px_rgba(0,168,255,0.25)] will-change-transform"
      />

      {/* 2. Inner Dot (Instant 1:1 precision with cursor position) */}
      <div
        ref={dotRef}
        style={{
          width: `${dotSize}px`,
          height: `${dotSize}px`,
          backgroundColor: dotColor,
          opacity: isVisible ? dotOpacity : 0,
          transition: 'width 0.2s ease, height 0.2s ease, background-color 0.2s ease, opacity 0.2s ease',
        }}
        className="fixed top-0 left-0 rounded-full shadow-[0_0_8px_rgba(0,168,255,0.6)] will-change-transform"
      />

      {/* 3. Click Ripple Bursts (Inspired by KPLC @keyframes click) */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          style={{
            left: `${ripple.x}px`,
            top: `${ripple.y}px`,
          }}
          className="fixed pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00a8ff] bg-[#00a8ff]/20 animate-kplc-ripple"
        />
      ))}
    </div>
  );
}
