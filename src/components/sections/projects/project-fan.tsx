import { selectableCard } from "@/components/ui/card";
import { ImageSlot } from "@/components/ui/image-slot";
import { assetFolders } from "@/config/assets";
import { cn } from "@/lib/cn";

import type { ProjectWithImage } from "./projects";

interface ProjectFanProps {
    projects: ProjectWithImage[];
    selected: number;
    onSelect: (index: number) => void;
    className?: string;
}

/**
 * Project cards fanned out like a hand of playing cards. Every card rotates around the same
 * point below the hand, and each card overlaps the ones after it. The selected card lifts out along
 * its own angle and comes to the front.
 */
export function ProjectFan({ projects, selected, onSelect, className }: ProjectFanProps) {
    return (
        // --fan-angle: degrees between neighbouring cards (narrower on phones so the hand fits).
        <div className={cn("relative mx-auto h-[18rem] w-full max-w-md [--fan-angle:10deg] sm:h-[22rem] sm:[--fan-angle:14deg]", className)}>
            {projects.map((project, i) => {
                const offset = i - (projects.length - 1) / 2;
                const isSelected = i === selected;

                return (
                    <button
                        key={project.id}
                        type="button"
                        onClick={() => onSelect(i)}
                        aria-pressed={isSelected}
                        className={cn(
                            selectableCard(isSelected),
                            "absolute bottom-6 left-1/2 flex aspect-[5/7] w-36 origin-[50%_240%] flex-col gap-2.5 p-2.5 text-left sm:w-44 sm:p-3",
                            "transition-[transform,background-color,border-color] duration-300 ease-out",
                            isSelected ? "[--lift:-2.25rem]" : "[--lift:0rem] hover:[--lift:-0.75rem]",
                        )}
                        style={{
                            transform: `translateX(-50%) rotate(calc(var(--fan-angle) * ${offset})) translateY(var(--lift))`,
                            // Earlier cards sit on top of later ones; the selected card is always on top.
                            zIndex: isSelected ? projects.length + 1 : projects.length - i,
                        }}
                    >
                        <ImageSlot
                            src={project.image}
                            alt=""
                            folder={assetFolders.project(project.id)}
                            position={project.imagePosition}
                            className="min-h-0 w-full flex-1 rounded-xl"
                            sizes="176px"
                            compact
                        />
                        <span className="px-1 pb-1 text-sm font-semibold leading-snug">{project.title}</span>
                    </button>
                );
            })}
        </div>
    );
}
