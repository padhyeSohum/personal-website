"use client";

import { useEffect, useState } from "react";

import { SocialLinks } from "@/components/ui/social-links";
import { cn } from "@/lib/cn";

import styles from "./navbar.module.css";

/** Always show the notch this close to the top of the page (px). */
const ALWAYS_SHOWN_NEAR_TOP = 80;
/** Ignore scrolls smaller than this (px), so tiny wobbles don't flicker the notch. */
const SCROLL_THRESHOLD = 8;

/**
 * A notch hanging from the middle of the top edge (like a MacBook's or an iPhone's) holding the
 * social links. It slides up out of view while you scroll down and comes back as soon as you
 * scroll up (or tab to one of its links).
 */
export function Navbar() {
    const hidden = useHiddenWhileScrollingDown();

    return (
        <header
            className={cn(
                "pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center transition-transform duration-300 ease-out motion-reduce:transition-none",
                // Far enough up that the notch's shadow goes too.
                hidden && "-translate-y-[calc(100%+1.5rem)] focus-within:translate-y-0",
            )}
        >
            <nav aria-label="Socials" className={cn(styles.notch, "pointer-events-auto px-3 pb-1 pt-0.5")}>
                <SocialLinks />
            </nav>
        </header>
    );
}

function useHiddenWhileScrollingDown(): boolean {
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        let lastY = window.scrollY;
        let frame = 0;

        const update = () => {
            frame = 0;
            const y = window.scrollY;
            if (y < ALWAYS_SHOWN_NEAR_TOP) {
                setHidden(false);
                lastY = y;
            } else if (y > lastY + SCROLL_THRESHOLD) {
                setHidden(true);
                lastY = y;
            } else if (y < lastY - SCROLL_THRESHOLD) {
                setHidden(false);
                lastY = y;
            }
        };
        // At most one check per frame, however many scroll events fire.
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            cancelAnimationFrame(frame);
        };
    }, []);

    return hidden;
}
