"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/cn";

import styles from "./emphasis.module.css";

/** Glitch timing. Every value is a [min, max] range; each burst and frame picks randomly within it. */
const GLITCH = {
    /** Quiet time between bursts. */
    gapMs: [2000, 7000],
    /** Quiet time between bursts while the word is hovered. */
    hoverGapMs: [500, 1800],
    /** Glitched frames per burst. */
    frames: [2, 5],
    /** How long each glitched frame stays on screen. */
    frameMs: [90, 420],
    /** How long the word snaps back to normal between two glitched frames, now and then. */
    cleanFrameMs: [40, 140],
    /** Chance that a frame after the first is one of those clean frames. */
    cleanFrameChance: 0.25,
} as const;

type Range = readonly [number, number];

const between = ([min, max]: Range) => min + Math.random() * (max - min);
const chance = (probability: number) => Math.random() < probability;
/** A random offset of at least `min` and at most `max` (in em), in either direction. */
const offset = (min: number, max: number) => (chance(0.5) ? -1 : 1) * between([min, max]);

/** A horizontal band of the word, as a clip-path. */
function randomSlice(): string {
    const top = between([0, 75]);
    const height = between([12, 50]);
    return `inset(${top.toFixed(1)}% 0 ${Math.max(0, 100 - top - height).toFixed(1)}% 0)`;
}

/** One glitched frame: the word jitters, and the red and cyan copies tear into offset slices. */
function applyGlitchFrame(text: HTMLElement, red: HTMLElement, cyan: HTMLElement) {
    text.style.transform = chance(0.65)
        ? `translate(${offset(0.01, 0.05).toFixed(3)}em, ${offset(0, 0.025).toFixed(3)}em) skewX(${offset(2, 10).toFixed(1)}deg)`
        : "";
    for (const layer of [red, cyan]) {
        layer.style.clipPath = chance(0.85) ? randomSlice() : "";
        layer.style.transform = `translate(${offset(0.06, 0.24).toFixed(3)}em, ${offset(0, 0.03).toFixed(3)}em)`;
    }
}

/** Back to the resting look from the stylesheet. */
function clearGlitch(...elements: HTMLElement[]) {
    for (const element of elements) {
        element.style.transform = "";
        element.style.clipPath = "";
    }
}

/**
 * An emphasized word: Menlo, with a choppy, Spider-Verse-style glitch (offset colour layers
 * and sliced frames). It glitches in bursts at random moments, with random frames, more often
 * while hovered, and stays still for visitors who prefer reduced motion.
 */
export function Emphasis({ children, className }: { children: string; className?: string }) {
    const textRef = useRef<HTMLSpanElement>(null);
    const redRef = useRef<HTMLSpanElement>(null);
    const cyanRef = useRef<HTMLSpanElement>(null);
    const hovered = useRef(false);
    /** Starts a burst soon, unless one is already playing (set up by the effect below). */
    const glitchSoon = useRef<() => void>(() => {});

    useEffect(() => {
        const text = textRef.current;
        const red = redRef.current;
        const cyan = cyanRef.current;
        if (!text || !red || !cyan) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let timer = 0;
        let bursting = false;

        const rest = () => {
            bursting = false;
            clearGlitch(text, red, cyan);
            timer = window.setTimeout(burst, between(hovered.current ? GLITCH.hoverGapMs : GLITCH.gapMs));
        };

        const burst = () => {
            bursting = true;
            let framesLeft = Math.round(between(GLITCH.frames));
            let first = true;
            const nextFrame = () => {
                if (framesLeft === 0) return rest();
                if (!first && chance(GLITCH.cleanFrameChance)) {
                    clearGlitch(text, red, cyan);
                    timer = window.setTimeout(nextFrame, between(GLITCH.cleanFrameMs));
                    return;
                }
                first = false;
                framesLeft -= 1;
                applyGlitchFrame(text, red, cyan);
                timer = window.setTimeout(nextFrame, between(GLITCH.frameMs));
            };
            nextFrame();
        };

        glitchSoon.current = () => {
            if (bursting) return;
            window.clearTimeout(timer);
            timer = window.setTimeout(burst, between([0, 250]));
        };

        // A random first wait, so several emphasized words never glitch in sync.
        timer = window.setTimeout(burst, between([500, GLITCH.gapMs[1]]));

        return () => {
            window.clearTimeout(timer);
            glitchSoon.current = () => {};
            clearGlitch(text, red, cyan);
        };
    }, []);

    return (
        <span
            className={cn(styles.glitch, "font-mono", className)}
            onMouseEnter={() => {
                hovered.current = true;
                glitchSoon.current();
            }}
            onMouseLeave={() => {
                hovered.current = false;
            }}
        >
            <span ref={textRef} className={styles.text}>
                {children}
            </span>
            <span ref={redRef} aria-hidden="true" className={cn(styles.layer, styles.layerRed)}>
                {children}
            </span>
            <span ref={cyanRef} aria-hidden="true" className={cn(styles.layer, styles.layerCyan)}>
                {children}
            </span>
        </span>
    );
}
