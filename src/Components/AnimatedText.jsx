"use client";

import React from 'react';
import { motion } from 'framer-motion';

const createCharVariants = (duration) => ({
    hidden: {
        opacity: 0,
        y: 10,
        filter: "blur(6px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration,
            ease: [0.22, 1, 0.36, 1],
        },
    },
});

const renderAnimatedTokens = (text, keyPrefix, charVariants) =>
    String(text || "")
        .split(/(\s+)/)
        .map((token, tokenIdx) => {
            if (!token) return null;
            if (/^\s+$/.test(token)) {
                return (
                    <motion.span key={`${keyPrefix}-sp-${tokenIdx}`} variants={charVariants}>
                        {token}
                    </motion.span>
                );
            }

            return (
                <span key={`${keyPrefix}-w-${tokenIdx}`} className="inline-block whitespace-nowrap">
                    {Array.from(token).map((char, charIdx) => (
                        <motion.span
                            key={`${keyPrefix}-c-${tokenIdx}-${charIdx}`}
                            variants={charVariants}
                            className="inline-block"
                        >
                            {char}
                        </motion.span>
                    ))}
                </span>
            );
        });

const MOTION_TAGS = {
    h1: motion.h1,
    h2: motion.h2,
    h3: motion.h3,
    h4: motion.h4,
    p: motion.p,
    span: motion.span,
    div: motion.div,
};

const AnimatedText = ({
    as = 'p',
    text = '',
    segments = null,
    className = '',
    stagger = null,
    duration = null,
    delay = null,
    immediate = false,
}) => {
    const Component = MOTION_TAGS[as] || motion.p;

    const resolvedSegments = segments && segments.length > 0
        ? segments
        : [{ text: String(text || '') }];

    const fullText = resolvedSegments.map((s) => s.text || '').join('');
    const resolvedDuration = duration !== null ? duration : (immediate ? 0.42 : 0.28);
    const resolvedDelay = delay !== null ? delay : (immediate ? 0.08 : 0.04);
    const computedStagger =
        stagger !== null
            ? stagger
            : immediate
                ? Math.min(0.022, Math.max(0.005, 0.85 / Math.max(1, fullText.length)))
                : Math.min(0.013, Math.max(0.0025, 0.45 / Math.max(1, fullText.length)));

    const charVariants = createCharVariants(resolvedDuration);

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: computedStagger,
                delayChildren: resolvedDelay,
            },
        },
    };

    return (
        <Component
            variants={containerVariants}
            initial="hidden"
            {...(immediate
                ? { animate: 'visible' }
                : { whileInView: 'visible', viewport: { once: true, amount: 0.15 } })}
            aria-label={fullText}
            className={className}
        >
            <span aria-hidden="true">
                {resolvedSegments.map((seg, idx) => {
                    if (!seg.text) return null;
                    if (seg.className || seg.underline) {
                        return (
                            <span key={idx} className={seg.className || 'relative inline-block'}>
                                {renderAnimatedTokens(seg.text, `seg-${idx}`, charVariants)}
                                {seg.underline && (
                                    <motion.span
                                        initial={{ scaleX: 0 }}
                                        {...(immediate
                                            ? { animate: { scaleX: 1 } }
                                            : { whileInView: { scaleX: 1 }, viewport: { once: true, amount: 0.15 } })}
                                        transition={{
                                            duration: 0.75,
                                            delay: seg.underlineDelay ?? 0.45,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        className="absolute -bottom-1 left-0 w-full h-[3px] origin-left rounded-full bg-gradient-to-r from-[#65a30d] via-[#C4F000] to-cyan-400"
                                    />
                                )}
                            </span>
                        );
                    }
                    return <React.Fragment key={idx}>{renderAnimatedTokens(seg.text, `seg-${idx}`, charVariants)}</React.Fragment>;
                })}
            </span>
        </Component>
    );
};

export default AnimatedText;
