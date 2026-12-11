"use client";

import { accentBorderHover, accentBorderSelected } from "@/components/ui/accent-border";
import { Card, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/cn";

import { useOpenTool, useSelectedProject } from "../selection";

/**
 * Where a tool was used. With an `href` it links there: to the job's card in the timeline, or
 * to Projects, showing the project at `projectIndex`.
 */
export interface Usage {
    name: string;
    kind?: "Project" | "Experience";
    href?: string;
    projectIndex?: number;
}

const chip = "block rounded-full border px-3 py-1 text-sm";

export interface StackListGroup {
    id: string;
    label: string;
    items: { name: string; usedIn: Usage[] }[];
}

/**
 * Every tool at once, in one card per group. Picking a tool (click or tap, so it works on
 * phones) shows where it was used along the bottom of its card; those link to the job or
 * project. Picking it again closes it. The experience timeline's tool chips open a tool here
 * too. Tools that aren't in any listed job or project are plain, unclickable chips.
 */
export function StackList({ groups }: { groups: StackListGroup[] }) {
    const [open, setOpen] = useOpenTool();
    const [, selectProject] = useSelectedProject();

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((group) => {
                const openItem = group.items.find((item) => item.name === open);
                const footerId = `stack-usage-${group.id}`;

                return (
                    <Card key={group.id}>
                        <div className="flex flex-1 flex-col gap-3 p-5">
                            <h3 className="text-xs font-medium uppercase tracking-wider text-fg/50">{group.label}</h3>
                            <ul className="flex flex-wrap gap-2">
                                {group.items.map((item) => {
                                    const isOpen = item.name === open;
                                    if (item.usedIn.length === 0) {
                                        return (
                                            <li key={item.name}>
                                                <span className={cn(chip, "border-white/[0.06] text-fg/60")}>{item.name}</span>
                                            </li>
                                        );
                                    }
                                    return (
                                        <li key={item.name}>
                                            <button
                                                type="button"
                                                onClick={() => setOpen(isOpen ? null : item.name)}
                                                aria-expanded={isOpen}
                                                aria-controls={footerId}
                                                className={cn(
                                                    chip,
                                                    "transition-colors duration-200",
                                                    isOpen
                                                        ? cn(accentBorderSelected, "bg-white/10 text-fg")
                                                        : cn("border-white/15 bg-white/[0.05] text-fg/85 hover:text-fg", accentBorderHover),
                                                )}
                                            >
                                                {item.name}
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        {/* Live region, so screen readers hear the list when it changes. */}
                        <div id={footerId} aria-live="polite">
                            {openItem && (
                                <CardFooter key={openItem.name} spread={false} className="animate-fade-in">
                                    <span className="text-fg/50">Used in</span>
                                    {openItem.usedIn.map((usage) => (
                                        <UsageLink key={usage.name} usage={usage} onPickProject={selectProject} />
                                    ))}
                                </CardFooter>
                            )}
                        </div>
                    </Card>
                );
            })}
        </div>
    );
}

function UsageLink({ usage, onPickProject }: { usage: Usage; onPickProject: (index: number) => void }) {
    const pill = "rounded-full border px-2.5 py-0.5";
    const { href, projectIndex } = usage;

    if (!href) {
        return <span className={cn(pill, "border-white/10 text-fg/80")}>{usage.name}</span>;
    }

    return (
        <a
            href={href}
            onClick={() => projectIndex !== undefined && onPickProject(projectIndex)}
            title={`Go to ${usage.name} in ${usage.kind === "Project" ? "Projects" : "Experience"}`}
            className={cn(pill, "border-white/10 text-fg/85 transition-colors duration-200 hover:text-fg", accentBorderHover)}
        >
            {usage.name}
        </a>
    );
}
