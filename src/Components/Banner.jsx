"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import HeroBackground from '@/Components/HeroBackground';
import profilePic from "../assets/portfolio_pp.jpg";

const HEADING_PREFIX = "I am ";
const HEADING_HIGHLIGHT = "Web Developer";
const HEADING_SUFFIX = ", indie maker, and digital nomad living on the internet.";
const TOTAL_HEADING_CHARS = HEADING_PREFIX.length + HEADING_HIGHLIGHT.length + HEADING_SUFFIX.length;

const Banner = () => {
    const [typedCount, setTypedCount] = useState(0);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            setTypedCount(TOTAL_HEADING_CHARS);
            return;
        }

        setTypedCount(0);
        let rafId = null;
        let startTime = null;
        const startDelayMs = 180;
        const msPerChar = 24;

        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime - startDelayMs;
            if (elapsed > 0) {
                const nextCount = Math.min(TOTAL_HEADING_CHARS, Math.floor(elapsed / msPerChar) + 1);
                setTypedCount((prev) => (prev === nextCount ? prev : nextCount));
                if (nextCount >= TOTAL_HEADING_CHARS) return;
            }
            rafId = window.requestAnimationFrame(step);
        };

        rafId = window.requestAnimationFrame(step);
        return () => {
            if (rafId) window.cancelAnimationFrame(rafId);
        };
    }, []);

    const prefixTyped = HEADING_PREFIX.slice(0, Math.min(typedCount, HEADING_PREFIX.length));
    const highlightTyped =
        typedCount > HEADING_PREFIX.length
            ? HEADING_HIGHLIGHT.slice(0, Math.min(typedCount - HEADING_PREFIX.length, HEADING_HIGHLIGHT.length))
            : "";
    const suffixTyped =
        typedCount > HEADING_PREFIX.length + HEADING_HIGHLIGHT.length
            ? HEADING_SUFFIX.slice(0, typedCount - HEADING_PREFIX.length - HEADING_HIGHLIGHT.length)
            : "";

    const isTypingComplete = typedCount >= TOTAL_HEADING_CHARS;
    const isHighlightComplete = typedCount >= HEADING_PREFIX.length + HEADING_HIGHLIGHT.length;

    const caretElement = (
        <motion.span
            aria-hidden="true"
            animate={
                isTypingComplete
                    ? { opacity: [1, 0, 1] }
                    : { opacity: 1 }
            }
            transition={
                isTypingComplete
                    ? { repeat: Infinity, duration: 0.9, ease: "easeInOut" }
                    : { duration: 0.1 }
            }
            className="inline-block w-[3px] h-[0.88em] align-middle ml-1 -mt-1 rounded-full bg-gradient-to-b from-[#65a30d] to-cyan-500 dark:from-[#C4F000] dark:to-cyan-400 shadow-[0_0_10px_rgba(196,240,0,0.75)]"
        />
    );
    // Parent stagger variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1,
            }
        }
    };

    // Text items: Fade and glide smoothly from Left to Right
    const textItemVariants = {
        hidden: { opacity: 0, x: -80 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                type: "spring",
                stiffness: 55,
                damping: 16
            }
        }
    };

    // Profile Image: Fade and glide smoothly from Right to Left
    const imageVariants = {
        hidden: { opacity: 0, x: 80 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                type: "spring",
                stiffness: 55,
                damping: 16,
                delay: 0.3
            }
        }
    };

    // Marquee slide-up entry on load
    const marqueeVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 60,
                damping: 14,
                delay: 0.8
            }
        }
    };

    return (
        <section className="min-h-[calc(100vh-80px)] overflow-hidden w-full flex items-center text-slate-900 dark:text-white px-6 sm:px-12 md:px-20 pb-28 md:pb-24 relative">
            {/* Creative interactive background */}
            <HeroBackground />

            <div className="max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-12 relative z-10">

                {/* Text Section (Fading from left to right) */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full md:w-[65%] space-y-6 text-center md:text-left"
                >
                    {/* Live status pill */}
                    <motion.div
                        variants={textItemVariants}
                        className="flex justify-center md:justify-start"
                    >
                        <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-white/80 dark:bg-zinc-900/70 border border-slate-200 dark:border-zinc-800 backdrop-blur-md text-slate-700 dark:text-zinc-300 shadow-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#65a30d] dark:bg-[#C4F000] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#65a30d] dark:bg-[#C4F000]"></span>
                            </span>
                            Available for freelance &amp; full-stack projects
                        </span>
                    </motion.div>

                    <motion.h1 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.35 }}
                        aria-label={`${HEADING_PREFIX}${HEADING_HIGHLIGHT}${HEADING_SUFFIX}`}
                        className="relative text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-tight text-slate-600 dark:text-gray-400"
                    >
                        {/* Invisible placeholder reserves exact multi-line height so typing never shifts layout */}
                        <span aria-hidden="true" className="invisible select-none block">
                            {HEADING_PREFIX}
                            <span className="font-semibold">{HEADING_HIGHLIGHT}</span>
                            {HEADING_SUFFIX}
                        </span>

                        {/* Smooth character-by-character typing overlay */}
                        <span aria-hidden="true" className="absolute inset-0 block">
                            {prefixTyped}
                            {typedCount <= HEADING_PREFIX.length && caretElement}

                            {highlightTyped && (
                                <span className="relative inline-block text-slate-900 dark:text-white font-semibold">
                                    {highlightTyped}
                                    <motion.span
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: isHighlightComplete ? 1 : 0 }}
                                        transition={{ duration: 0.65, ease: "easeOut" }}
                                        className="absolute -bottom-1 left-0 w-full h-[3px] origin-left rounded-full bg-gradient-to-r from-[#65a30d] via-[#C4F000] to-cyan-400"
                                    />
                                    {typedCount > HEADING_PREFIX.length &&
                                        typedCount <= HEADING_PREFIX.length + HEADING_HIGHLIGHT.length &&
                                        caretElement}
                                </span>
                            )}

                            {suffixTyped}
                            {typedCount > HEADING_PREFIX.length + HEADING_HIGHLIGHT.length && caretElement}
                        </span>
                    </motion.h1>

                    <motion.p 
                        variants={textItemVariants}
                        className="text-slate-600 dark:text-gray-400 text-base sm:text-lg md:text-xl font-light max-w-2xl mx-auto md:mx-0 leading-relaxed"
                    >
                        Hi, I&apos;m Ruhul Amin — I&apos;m a full stack Web developer with 2+ years of experience focusing on app interfaces.
                    </motion.p>

                    <motion.div 
                        variants={textItemVariants}
                        className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-4"
                    >
                        <motion.a 
                            href="/assets/Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            className="relative overflow-hidden bg-[#65a30d] dark:bg-[#D4FF00] hover:bg-[#558b0b] dark:hover:bg-[#b8dd00] text-white dark:text-black font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full flex items-center gap-2 transition-colors cursor-pointer shadow-lg shadow-[#65a30d]/15 dark:shadow-[#D4FF00]/15 group"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Download CV
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 17V3" />
                                    <path d="m6 11 6 6 6-6" />
                                    <path d="M19 21H5" />
                                </svg>
                            </span>
                        </motion.a>

                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-6 sm:px-7 py-3 sm:py-4 rounded-full border border-slate-300 dark:border-zinc-700/80 bg-white/80 dark:bg-zinc-900/60 backdrop-blur-md text-slate-800 dark:text-zinc-200 hover:border-[#65a30d] dark:hover:border-[#C4F000] hover:text-[#65a30d] dark:hover:text-[#C4F000] font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                        >
                            Explore Projects
                            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* Profile Image (Fading from right to left) */}
                <motion.div 
                    variants={imageVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full md:w-[35%] flex justify-center md:justify-end"
                >
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                        className="relative"
                    >
                        <motion.div
                            whileHover={{ scale: 1.03, rotateZ: 1.5 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15 }}
                            className="relative group cursor-pointer"
                        >
                            {/* Soft gradient aura behind portrait */}
                            <div className="absolute -inset-2 bg-gradient-to-tr from-[#65a30d]/20 via-cyan-400/15 to-indigo-500/20 dark:from-[#C4F000]/20 dark:via-cyan-400/15 dark:to-indigo-500/20 rounded-[36px] blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <img
                                src={profilePic.src}
                                alt="Ruhul Amin Profile Picture"
                                className="w-[240px] sm:w-[280px] md:w-[320px] lg:w-[360px] aspect-4/5 object-cover rounded-[32px] border border-slate-200 dark:border-white/15 shadow-2xl relative z-10 transition-colors group-hover:border-[#65a30d]/50 dark:group-hover:border-[#C4F000]/40"
                            />

                            {/* Floating experience micro-badge */}
                            <motion.div
                                animate={{ y: [0, 5, 0] }}
                                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                                className="hidden sm:flex items-center gap-2 absolute -bottom-4 -left-6 z-20 px-4 py-2 rounded-2xl bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-slate-200 dark:border-zinc-700/80 shadow-xl"
                            >
                                <span className="text-lg font-extrabold text-[#65a30d] dark:text-[#C4F000]">2+</span>
                                <span className="text-[11px] leading-tight font-semibold text-slate-700 dark:text-zinc-300">
                                    Years<br />Experience
                                </span>
                            </motion.div>

                            {/* Floating role micro-badge */}
                            <motion.div
                                animate={{ y: [0, -5, 0] }}
                                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.6 }}
                                className="hidden sm:flex items-center gap-1.5 absolute -top-3 -right-4 z-20 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-slate-200 dark:border-zinc-700/80 shadow-xl"
                            >
                                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                                <span className="text-[11px] font-bold tracking-wide text-slate-800 dark:text-zinc-200">
                                    Full-Stack
                                </span>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </motion.div>

            </div>

            {/* Infinite Scrolling Marquee at the very bottom */}
            <motion.div 
                variants={marqueeVariants}
                initial="hidden"
                animate="visible"
                className="absolute bottom-0 left-0 w-full bg-white/70 dark:bg-zinc-950/40 border-t border-slate-200 dark:border-zinc-900/60 py-5 overflow-hidden backdrop-blur-xs select-none"
            >
                <div className="animate-marquee flex gap-16 text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-slate-500 dark:text-zinc-500">
                    {/* Half 1 */}
                    <div className="flex gap-16 shrink-0 items-center">
                        <span>Full Stack Web Developer</span>
                        <span className="text-[#65a30d] dark:text-[#C4F000]">•</span>
                        <span>Next.js &amp; React Expert</span>
                        <span className="text-[#65a30d] dark:text-[#C4F000]">•</span>
                        <span>UI/UX Designer</span>
                        <span className="text-[#65a30d] dark:text-[#C4F000]">•</span>
                        <span>Node.js Backend Specialist</span>
                        <span className="text-[#65a30d] dark:text-[#C4F000]">•</span>
                        <span>Clean Code Architect</span>
                        <span className="text-[#65a30d] dark:text-[#C4F000]">•</span>
                        <span>Framer Motion Animations</span>
                        <span className="text-[#65a30d] dark:text-[#C4F000]">•</span>
                    </div>
                    {/* Half 2 (identical duplicate) */}
                    <div className="flex gap-16 shrink-0 items-center">
                        <span>Full Stack Web Developer</span>
                        <span className="text-[#65a30d] dark:text-[#C4F000]">•</span>
                        <span>Next.js &amp; React Expert</span>
                        <span className="text-[#65a30d] dark:text-[#C4F000]">•</span>
                        <span>UI/UX Designer</span>
                        <span className="text-[#65a30d] dark:text-[#C4F000]">•</span>
                        <span>Node.js Backend Specialist</span>
                        <span className="text-[#65a30d] dark:text-[#C4F000]">•</span>
                        <span>Clean Code Architect</span>
                        <span className="text-[#65a30d] dark:text-[#C4F000]">•</span>
                        <span>Framer Motion Animations</span>
                        <span className="text-[#65a30d] dark:text-[#C4F000]">•</span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Banner;