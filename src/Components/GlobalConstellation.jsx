"use client";

import React, { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';

const GlobalConstellation = () => {
    const canvasRef = useRef(null);
    const mouseRef = useRef({ x: -1000, y: -1000, active: false });
    const { theme } = useTheme();
    const isDark = theme !== 'light';

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId = null;
        let width = 0;
        let height = 0;
        let particles = [];
        let baseCount = 48;
        const maxTotalParticles = 95;

        const createParticle = (x, y, accent) => ({
            x,
            y,
            vx: (Math.random() - 0.5) * 0.48,
            vy: (Math.random() - 0.5) * 0.48,
            radius: Math.random() * 2 + 1.5,
            accent: accent ?? Math.random() > 0.35,
        });

        const initParticles = () => {
            baseCount = Math.min(72, Math.max(38, Math.floor((width * height) / 16000)));
            particles = Array.from({ length: baseCount }, () =>
                createParticle(Math.random() * width, Math.random() * height)
            );
        };

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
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

                // Node core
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
            mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
        };

        const handlePointerLeave = () => {
            mouseRef.current.active = false;
        };

        const handlePointerDown = (e) => {
            if (prefersReducedMotion) return;
            particles.push(createParticle(e.clientX, e.clientY, true));
            if (particles.length > maxTotalParticles) {
                particles.splice(0, particles.length - maxTotalParticles);
            }
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        document.addEventListener('mouseleave', handlePointerLeave);
        window.addEventListener('pointerdown', handlePointerDown, { passive: true });

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointermove', handlePointerMove);
            document.removeEventListener('mouseleave', handlePointerLeave);
            window.removeEventListener('pointerdown', handlePointerDown);
            if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
        };
    }, [isDark]);

    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
        >
            <canvas ref={canvasRef} className="w-full h-full" />
        </div>
    );
};

export default GlobalConstellation;
