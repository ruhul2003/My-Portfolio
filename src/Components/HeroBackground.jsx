"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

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
            const count = Math.min(48, Math.max(22, Math.floor((width * height) / 26000)));
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                radius: Math.random() * 1.8 + 1.1,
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
            const maxDistance = 135;
            const mouseRadius = 175;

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

                // Draw node
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.accent
                    ? `rgba(${primaryRgb}, ${isDark ? 0.55 : 0.45})`
                    : `rgba(${secondaryRgb}, ${isDark ? 0.45 : 0.35})`;
                ctx.fill();

                // Connect nearby nodes
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (dist < maxDistance) {
                        const alpha = (1 - dist / maxDistance) * (isDark ? 0.22 : 0.16);
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(${primaryRgb}, ${alpha})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }

                // Connect cursor to nearby nodes
                if (mouseRef.current.active) {
                    const mouseDist = Math.hypot(p.x - mouseRef.current.x, p.y - mouseRef.current.y);
                    if (mouseDist < mouseRadius) {
                        const alpha = (1 - mouseDist / mouseRadius) * (isDark ? 0.4 : 0.28);
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
                        ctx.strokeStyle = `rgba(${secondaryRgb}, ${alpha})`;
                        ctx.lineWidth = 1;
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

            {/* Interactive particle constellation canvas */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        </div>
    );
};

export default HeroBackground;
