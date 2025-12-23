"use client";

import { CSSProperties, ReactNode, useState } from "react";

interface MarqueeProps {
    className?: string,
    speed?: "slow" | "normal" | "fast",
    direction?: "left" | "right",
    children: ReactNode,
    pauseOnHover?: boolean,
}

export default function Marquee({ 
    className="", 
    speed="normal", 
    direction="left", 
    children, 
    pauseOnHover,
}: MarqueeProps) {
    const [paused, setPaused] = useState(false);

    const speedVar = speed === "slow" ? "40s" : speed === "normal" ? "30s" : "10s";
    const directionVar = direction === "left" ? "forwards" : "reverse";

    const handleMouseEnter = () => {
        if (pauseOnHover) {
            setPaused(true);
        }
    }

    const handleMouseLeave = () => {
        if (pauseOnHover) {
            setPaused(false);
        }
    }

    return (
        <div 
            className={`overflow-x-clip ${className}`}
            style={{
                "--speed": speedVar,
                "--direction": directionVar,
            } as CSSProperties }
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div 
                className="flex w-max animate-marqueeMove gap-4 pl-4 flex-shrink"
                style={{
                    animationPlayState: paused ? "paused" : "running"
                }}
            >
                {children}
                {children}
            </div>
        </div>
    )
}