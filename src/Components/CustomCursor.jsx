'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

export default function CustomCursor() {
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'pointer' | 'text'
  const [hoverLabel, setHoverLabel] = useState('');
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const [pulses, setPulses] = useState([]);
  const visibleRef = useRef(false);
  const pulseIdRef = useRef(0);

  const { theme } = useTheme();
  const isDark = theme !== 'light';

  // Instant core coordinates (zero lag precision crosshair)
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Smooth spring-trailing HUD reticle coordinates
  const hudX = useSpring(rawX, { damping: 24, stiffness: 320, mass: 0.45 });
  const hudY = useSpring(rawY, { damping: 24, stiffness: 320, mass: 0.45 });

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const noHover = window.matchMedia('(hover: none)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isCoarse || noHover || reducedMotion) {
      setIsDisabled(true);
      document.documentElement.classList.remove('custom-cursor-active');
      return;
    }

    setIsDisabled(false);
    document.documentElement.classList.add('custom-cursor-active');

    const moveCursor = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
    };

    const handleMouseDown = (e) => {
      setIsClicked(true);
      const id = ++pulseIdRef.current;
      setPulses((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setPulses((prev) => prev.filter((p) => p.id !== id));
      }, 550);
    };

    const handleMouseUp = () => setIsClicked(false);

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      visibleRef.current = true;
      setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target || !(target instanceof Element)) return;

      const textInput = target.closest('input, textarea, [contenteditable="true"]');
      if (textInput) {
        setCursorMode('text');
        setHoverLabel('INPUT');
        return;
      }

      const linkEl = target.closest('a');
      const buttonEl = target.closest('button, [role="button"], select');
      const clickableEl =
        target.classList.contains('cursor-pointer') ||
        target.closest('.cursor-pointer');

      if (linkEl || buttonEl || clickableEl) {
        setCursorMode('pointer');
        if (linkEl?.getAttribute('target') === '_blank') {
          setHoverLabel('OPEN ↗');
        } else if (linkEl) {
          setHoverLabel('NAV');
        } else if (buttonEl) {
          setHoverLabel('EXEC');
        } else {
          setHoverLabel('VIEW');
        }
        return;
      }

      setCursorMode('default');
      setHoverLabel('');
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [rawX, rawY]);

  if (isDisabled || !isVisible) return null;

  const isPointer = cursorMode === 'pointer';
  const isText = cursorMode === 'text';

  const primaryColor = isDark ? '#C4F000' : '#65a30d';
  const secondaryColor = isDark ? '#22d3ee' : '#0891b2';
  const activeColor = isPointer ? primaryColor : secondaryColor;

  const frameSize = isClicked ? 28 : isPointer ? 50 : isText ? 26 : 38;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Click Sonar Shockwaves */}
      <AnimatePresence>
        {pulses.map((pulse) => (
          <motion.div
            key={pulse.id}
            initial={{ opacity: 0.85, scale: 0.2 }}
            animate={{ opacity: 0, scale: 2.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{
              left: pulse.x,
              top: pulse.y,
              translateX: '-50%',
              translateY: '-50%',
              borderColor: primaryColor,
            }}
            className="fixed w-8 h-8 rounded-full border-2"
          />
        ))}
      </AnimatePresence>

      {/* Trailing Tech HUD Reticle (Brackets + Rotating Dashed Ring) */}
      <motion.div
        style={{
          x: hudX,
          y: hudY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: frameSize,
          height: frameSize,
          scale: isClicked ? 0.88 : 1,
        }}
        transition={{ type: 'spring', damping: 22, stiffness: 360, mass: 0.45 }}
        className="fixed top-0 left-0 flex items-center justify-center"
      >
        {/* Rotating Dashed Orbit Ring */}
        <motion.svg
          viewBox="0 0 60 60"
          animate={{ rotate: isPointer ? 180 : 360 }}
          transition={{
            repeat: Infinity,
            duration: isPointer ? 4 : 9,
            ease: 'linear',
          }}
          className="absolute inset-0 w-full h-full"
        >
          <circle
            cx="30"
            cy="30"
            r="26"
            fill="none"
            stroke={activeColor}
            strokeOpacity={isPointer ? 0.75 : 0.42}
            strokeWidth={isPointer ? '1.6' : '1.1'}
            strokeDasharray="6 6 2 6"
          />
        </motion.svg>

        {/* 4 Corner HUD Lock Brackets */}
        <span
          style={{ borderColor: primaryColor }}
          className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 rounded-tl-[2px] transition-opacity duration-200"
        />
        <span
          style={{ borderColor: primaryColor }}
          className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 rounded-tr-[2px] transition-opacity duration-200"
        />
        <span
          style={{ borderColor: primaryColor }}
          className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 rounded-bl-[2px] transition-opacity duration-200"
        />
        <span
          style={{ borderColor: primaryColor }}
          className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 rounded-br-[2px] transition-opacity duration-200"
        />

        {/* Subtle Inner Radial Glow on Hover */}
        <div
          style={{
            backgroundColor: isPointer ? `${primaryColor}1a` : `${secondaryColor}10`,
            boxShadow: isPointer ? `0 0 20px ${primaryColor}45` : `0 0 12px ${secondaryColor}28`,
          }}
          className="w-[72%] h-[72%] rounded-full transition-all duration-200"
        />
      </motion.div>

      {/* Instant Precision Crosshair Core + Micro HUD Tag */}
      <motion.div
        style={{
          x: rawX,
          y: rawY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed top-0 left-0 flex items-center justify-center"
      >
        {isText ? (
          /* Precision Tech I-Beam Caret for Inputs */
          <div
            style={{
              backgroundColor: primaryColor,
              boxShadow: `0 0 10px ${primaryColor}`,
            }}
            className="w-[2px] h-5 rounded-full"
          />
        ) : (
          /* Crosshair Ticks + Glowing Center Dot */
          <div className="relative flex items-center justify-center">
            <span
              style={{ backgroundColor: secondaryColor }}
              className="absolute -top-2.5 w-[1.5px] h-1.5 rounded-full opacity-80"
            />
            <span
              style={{ backgroundColor: secondaryColor }}
              className="absolute -bottom-2.5 w-[1.5px] h-1.5 rounded-full opacity-80"
            />
            <span
              style={{ backgroundColor: secondaryColor }}
              className="absolute -left-2.5 h-[1.5px] w-1.5 rounded-full opacity-80"
            />
            <span
              style={{ backgroundColor: secondaryColor }}
              className="absolute -right-2.5 h-[1.5px] w-1.5 rounded-full opacity-80"
            />
            <motion.div
              animate={{
                scale: isClicked ? 1.6 : isPointer ? 1.25 : 1,
                backgroundColor: isPointer ? primaryColor : secondaryColor,
              }}
              transition={{ duration: 0.15 }}
              style={{
                boxShadow: `0 0 10px ${activeColor}`,
              }}
              className="w-2 h-2 rounded-full"
            />
          </div>
        )}

        {/* Context-Aware Micro HUD Tag */}
        <AnimatePresence>
          {hoverLabel && (
            <motion.span
              key={hoverLabel}
              initial={{ opacity: 0, x: -4, scale: 0.85 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -4, scale: 0.85 }}
              transition={{ duration: 0.15 }}
              style={{
                color: isDark ? '#C4F000' : '#365314',
                borderColor: `${primaryColor}66`,
              }}
              className="absolute left-6 top-5 px-1.5 py-0.5 rounded bg-zinc-950/85 dark:bg-zinc-950/90 light:bg-white/95 border font-mono text-[9px] font-bold tracking-widest uppercase whitespace-nowrap shadow-md backdrop-blur-sm"
            >
              {hoverLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
