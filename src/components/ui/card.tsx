import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import { accentBorderHover, accentBorderSelected } from "./accent-border";

const cardBase = "rounded-2xl border shadow-lg shadow-black/20 backdrop-blur-md";
const cardIdle = "border-white/10 bg-ink-800/75";

/** The look shared by every card, for elements that can't use <Card>. */
export const cardSurface = cn(cardBase, cardIdle);

/**
 * Classes for a clickable card (like the job and project cards): the border lights up yellow
 * and the card brightens on hover, more when selected, and most when hovering the selected one.
 * Add your own `transition-*` classes.
 */
export function selectableCard(selected: boolean): string {
    return cn(
        cardBase,
        selected ? cn(accentBorderSelected, "bg-ink-600/80") : cn(cardIdle, accentBorderHover, "hover:bg-ink-700/80"),
    );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
    return <div className={cn(cardSurface, "flex flex-col overflow-hidden", className)}>{children}</div>;
}

export function CardBody({ className, children }: { className?: string; children: ReactNode }) {
    return <div className={cn("flex flex-1 flex-col gap-4 p-6 sm:p-8", className)}>{children}</div>;
}

interface CardFooterProps {
    className?: string;
    /** Push the first and last items to opposite ends (default), or line items up from the left. */
    spread?: boolean;
    children: ReactNode;
}

/** The thin, slightly tinted strip along the bottom of a card. */
export function CardFooter({ className, spread = true, children }: CardFooterProps) {
    return (
        <div
            className={cn(
                "flex flex-wrap items-center gap-y-1.5 border-t border-white/10 bg-white/[0.04] px-6 py-2.5 text-xs text-fg/60 sm:px-8",
                spread ? "justify-between gap-x-4" : "gap-x-2",
                className,
            )}
        >
            {children}
        </div>
    );
}
