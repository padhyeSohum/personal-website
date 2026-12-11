"use client";

import { accentBorderHover } from "@/components/ui/accent-border";
import { cn } from "@/lib/cn";

import { useOpenTool } from "../selection";

/** A tool used in a job. Clicking it jumps to My Stack with that tool's "Used in" list open. */
export function ToolChip({ name }: { name: string }) {
    const [, openTool] = useOpenTool();

    return (
        <a
            href="#stack"
            onClick={() => openTool(name)}
            title={`See ${name} in My Stack`}
            className={cn(
                "block rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs text-fg/75 transition-colors duration-200 hover:text-fg",
                accentBorderHover,
            )}
        >
            {name}
        </a>
    );
}
