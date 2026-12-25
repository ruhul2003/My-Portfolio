"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

const CODE_GLYPHS = ['</>', '{ }', '=>', 'const', '01', '[]', '()', '::'];

const HeroBackground = () => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const mouseRef = useRef({ x: -1000, y: -1000, active: false });
    const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
    const { theme } = useTheme();
    const isDark = theme !== 'light';

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId = null;
        let width = 0;
        let height = 0;
        let particles = [];

        const initParticles = () => {
            const count = Math.min(72, Math.max(36, Math.floor((width * height) / 16000)));
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                radius: Math.random() * 2 + 1.5,
                accent: Math.random() > 0.35,
            }));
        };

        const resize = () => {
            const rect = container.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            initParticles();
        };

        resize();
        window.addEventListener('resize', resize);

        const drawFrame = () => {
            ctx.clearRect(0, 0, width, height);

            const primaryRgb = isDark ? '196, 240, 0' : '101, 163, 13';
            const secondaryRgb = isDark ? '56, 189, 248' : '79, 70, 229';
            const maxDistance = 175;
            const mouseRadius = 220;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                if (!prefersReducedMotion) {
                    p.x += p.vx;
                    p.y += p.vy;

                    if (p.x < 0 || p.x > width) p.vx *= -1;
                    if (p.y < 0 || p.y > height) p.vy *= -1;

                    if (mouseRef.current.active) {
                        const dx = mouseRef.current.x - p.x;
                        const dy = mouseRef.current.y - p.y;
                        const dist = Math.hypot(dx, dy);
                        if (dist > 10 && dist < mouseRadius) {
                            const force = (mouseRadius - dist) / mouseRadius;
                            p.x -= (dx / dist) * force * 0.55;
                            p.y -= (dy / dist) * force * 0.55;
                        }
                    }
                }

                // Soft outer halo
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
                ctx.fillStyle = p.accent
                    ? `rgba(${primaryRgb}, ${isDark ? 0.16 : 0.12})`
                    : `rgba(${secondaryRgb}, ${isDark ? 0.14 : 0.1})`;
                ctx.fill();

                // Draw node core
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.accent
                    ? `rgba(${primaryRgb}, ${isDark ? 0.85 : 0.72})`
                    : `rgba(${secondaryRgb}, ${isDark ? 0.78 : 0.65})`;
                ctx.fill();

                // Connect nearby nodes
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (dist < maxDistance) {
                        const alpha = (1 - dist / maxDistance) * (isDark ? 0.55 : 0.42);
                        const fiberRgb = p.accent && p2.accent ? primaryRgb : secondaryRgb;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(${fiberRgb}, ${alpha})`;
                        ctx.lineWidth = 1.25;
                        ctx.stroke();
                    }
                }

                // Connect cursor to nearby nodes
                if (mouseRef.current.active) {
                    const mouseDist = Math.hypot(p.x - mouseRef.current.x, p.y - mouseRef.current.y);
                    if (mouseDist < mouseRadius) {
                        const alpha = (1 - mouseDist / mouseRadius) * (isDark ? 0.85 : 0.65);
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
                        ctx.strokeStyle = `rgba(${secondaryRgb}, ${alpha})`;
                        ctx.lineWidth = 1.5;
                        ctx.stroke();
                    }
                }
            }

            if (!prefersReducedMotion) {
                animationFrameId = window.requestAnimationFrame(drawFrame);
            }
        };

        drawFrame();

        const handlePointerMove = (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
                mouseRef.current = { x, y, active: true };
                setSpotlight({
                    x: (x / rect.width) * 100,
                    y: (y / rect.height) * 100,
                    active: true,
                });
            } else {
                mouseRef.current.active = false;
                setSpotlight((prev) => ({ ...prev, active: false }));
            }
        };

        const handlePointerLeave = () => {
            mouseRef.current.active = false;
            setSpotlight((prev) => ({ ...prev, active: false }));
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        container.addEventListener('pointerleave', handlePointerLeave);

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointermove', handlePointerMove);
            container.removeEventListener('pointerleave', handlePointerLeave);
            if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
        };
    }, [isDark]);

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

            {/* Interactive particle constellation canvas */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        </div>
    );
};

export default HeroBackground;
