import type { ReactNode } from "react";

import { getSection, type SectionId } from "@/config/sections";
import { cn } from "@/lib/cn";

import { Container } from "./container";

interface SectionProps {
    id: SectionId;
    className?: string;
    /**
     * The section's content. It isn't wrapped in a Container, so a section can go full width
     * when it needs to; wrap it in <Container> for the normal page width.
     */
    children: ReactNode;
}

/** A page section with its anchor id and heading, both taken from src/config/sections.ts. */
export function Section({ id, className, children }: SectionProps) {
    const { title } = getSection(id);
    const headingId = `${id}-heading`;

    return (
        <section id={id} aria-labelledby={title ? headingId : undefined} className={cn("py-20 sm:py-28", className)}>
            {title && (
                <Container>
                    <h2 id={headingId} className="mb-10 text-3xl font-bold tracking-tight sm:mb-12 sm:text-4xl">
                        {title}
                    </h2>
                </Container>
            )}
            {children}
        </section>
    );
}
