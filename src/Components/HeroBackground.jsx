"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

const CODE_GLYPHS = ['</>', '{ }', '=>', 'const', '01', '[]', '()', '::'];

const HeroBackground = () => {
    const containerRef = useRef(null);
    const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
    const { theme } = useTheme();
    const isDark = theme !== 'light';

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handlePointerMove = (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
                setSpotlight({
                    x: (x / rect.width) * 100,
                    y: (y / rect.height) * 100,
                    active: true,
                });
            } else {
                setSpotlight((prev) => ({ ...prev, active: false }));
            }
        };

        const handlePointerLeave = () => {
            setSpotlight((prev) => ({ ...prev, active: false }));
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        container.addEventListener('pointerleave', handlePointerLeave);

        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            container.removeEventListener('pointerleave', handlePointerLeave);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
        >
            {/* Architectural radial-masked grid */}
            <div className="absolute inset-0 hero-grid-pattern opacity-60 dark:opacity-45" />

            {/* Interactive cursor spotlight */}
            <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                    opacity: spotlight.active ? 1 : 0,
                    background: isDark
                        ? `radial-gradient(520px circle at ${spotlight.x}% ${spotlight.y}%, rgba(196, 240, 0, 0.09), rgba(56, 189, 248, 0.04) 40%, transparent 72%)`
                        : `radial-gradient(520px circle at ${spotlight.x}% ${spotlight.y}%, rgba(101, 163, 13, 0.1), rgba(79, 70, 229, 0.04) 40%, transparent 72%)`,
                }}
            />

            {/* Aurora drifting mesh blobs */}
            <motion.div
                animate={{
                    scale: [1, 1.18, 0.96, 1],
                    x: [0, 40, -25, 0],
                    y: [0, -30, 25, 0],
                    opacity: [0.45, 0.75, 0.5, 0.45],
                }}
                transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
                className="absolute top-[18%] left-[18%] w-[440px] h-[440px] bg-[#65a30d]/10 dark:bg-[#C4F000]/8 rounded-full blur-[130px] -translate-x-1/2 -translate-y-1/2"
            />

            <motion.div
                animate={{
                    scale: [1, 1.14, 1.02, 1],
                    x: [0, -35, 30, 0],
                    y: [0, 35, -20, 0],
                    opacity: [0.35, 0.65, 0.4, 0.35],
                }}
                transition={{ repeat: Infinity, duration: 16, ease: 'easeInOut', delay: 1.5 }}
                className="absolute bottom-[20%] right-[16%] w-[420px] h-[420px] bg-indigo-500/10 dark:bg-indigo-500/10 rounded-full blur-[125px] translate-x-1/2 translate-y-1/2"
            />

            <motion.div
                animate={{
                    scale: [0.95, 1.12, 0.95],
                    opacity: [0.2, 0.45, 0.2],
                }}
                transition={{ repeat: Infinity, duration: 11, ease: 'easeInOut', delay: 0.8 }}
                className="absolute top-[55%] left-[52%] w-[300px] h-[300px] bg-cyan-500/8 dark:bg-cyan-400/6 rounded-full blur-[110px] -translate-x-1/2 -translate-y-1/2"
            />

            {/* Subtle rotating orbital rings on the right side */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 55, ease: 'linear' }}
                className="hidden md:block absolute right-[10%] top-[44%] -translate-y-1/2 w-[460px] h-[460px] rounded-full border border-dashed border-slate-300/40 dark:border-[#C4F000]/10"
            />
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
                className="hidden md:block absolute right-[12%] top-[44%] -translate-y-1/2 w-[360px] h-[360px] rounded-full border border-slate-300/30 dark:border-cyan-400/10"
            />

            {/* Floating subtle code glyphs */}
            {CODE_GLYPHS.map((glyph, index) => {
                const top = `${12 + ((index * 11) % 68)}%`;
                const left = `${6 + ((index * 13) % 86)}%`;
                return (
                    <motion.span
                        key={glyph + index}
                        style={{ top, left }}
                        animate={{
                            y: [0, -14, 0],
                            opacity: [0.14, 0.32, 0.14],
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 5 + (index % 4) * 1.4,
                            delay: index * 0.45,
                            ease: 'easeInOut',
                        }}
                        className="absolute font-mono text-[11px] sm:text-xs font-semibold tracking-wider text-slate-400/50 dark:text-[#C4F000]/20"
                    >
                        {glyph}
                    </motion.span>
                );
            })}
        </div>
    );
};

export default HeroBackground;
