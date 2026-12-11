"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { site } from "@/config/site";
import { cn } from "@/lib/cn";

type Role = "current" | "previous" | "next";

/**
 * Full-screen background that crossfades through `images` in a random order. It's fixed to
 * the viewport, so only the page content scrolls over it. Only the current, previous and next
 * images are mounted at any time, so all 10–20 images aren't downloaded at once.
 */
export function BackgroundSlideshow({ images }: { images: string[] }) {
    const { intervalMs, fadeMs, dimming } = site.background;

    // Shuffled on the client after the first render, so each visit starts somewhere different.
    const [order, setOrder] = useState<string[] | null>(null);
    const [slide, setSlide] = useState<{ current: number; previous: number | null }>({ current: 0, previous: null });

    useEffect(() => {
        setOrder(shuffle(images));
    }, [images]);

    const count = order?.length ?? 0;

    useEffect(() => {
        if (count < 2) return;
        const timer = setInterval(() => {
            setSlide((s) => ({ current: (s.current + 1) % count, previous: s.current }));
        }, intervalMs);
        return () => clearInterval(timer);
    }, [count, intervalMs]);

    // Once the crossfade has finished, the previous image can be unmounted.
    useEffect(() => {
        if (slide.previous === null) return;
        const timer = setTimeout(() => setSlide((s) => ({ ...s, previous: null })), fadeMs);
        return () => clearTimeout(timer);
    }, [slide, fadeMs]);

    if (!order || count === 0) return null;

    const layers: Array<{ index: number; role: Role }> = [];
    if (slide.previous !== null) layers.push({ index: slide.previous, role: "previous" });
    layers.push({ index: slide.current, role: "current" });
    const next = (slide.current + 1) % count;
    if (count > 1 && !layers.some((layer) => layer.index === next)) layers.push({ index: next, role: "next" });

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh animate-fade-in overflow-hidden"
            style={{ animationDuration: `${fadeMs}ms` }}
        >
            {layers.map(({ index, role }) => (
                <Image
                    key={index}
                    src={order[index]}
                    alt=""
                    fill
                    sizes="100vw"
                    quality={70}
                    loading="eager"
                    className={cn(
                        "object-cover transition-opacity ease-in-out",
                        role === "next" ? "z-0 opacity-0" : "opacity-100",
                        role === "current" && "z-10",
                    )}
                    style={{ transitionDuration: `${fadeMs}ms` }}
                />
            ))}
            <div className="absolute inset-0 z-20 bg-ink" style={{ opacity: dimming }} />
        </div>
    );
}

function shuffle<T>(items: T[]): T[] {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}
