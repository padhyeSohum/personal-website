import { SiGithub } from "react-icons/si";

import { Card, CardBody, CardFooter } from "@/components/ui/card";
import { ExternalLink } from "@/components/ui/external-link";
import { ImageSlot } from "@/components/ui/image-slot";
import { assetFolders } from "@/config/assets";
import { cn } from "@/lib/cn";

import type { ProjectWithImage } from "./projects";

interface ProjectDetailsProps {
    projects: ProjectWithImage[];
    selected: number;
    className?: string;
}

/**
 * The big card: title, description and image, with the tech stack along the bottom.
 *
 * Every project's details are laid on top of each other in the same grid cell and only the
 * selected one is visible, so the card is always as tall as the longest project and doesn't
 * change size when you pick another one. In a shorter project the image grows into the spare
 * room, so there's no empty gap.
 */
export function ProjectDetails({ projects, selected, className }: ProjectDetailsProps) {
    return (
        <Card className={className}>
            <div className="grid flex-1">
                {projects.map((project, i) => {
                    const active = i === selected;
                    return (
                        <div
                            key={project.id}
                            aria-hidden={!active}
                            inert={!active}
                            className={cn("col-start-1 row-start-1 flex flex-col", active ? "animate-fade-in" : "invisible")}
                        >
                            <ProjectBody project={project} />
                            <CardFooter spread={false}>
                                <span className="sr-only">Tech stack:</span>
                                {project.techStack.map((tech) => (
                                    <span key={tech} className="rounded-full bg-white/[0.06] px-2.5 py-0.5">
                                        {tech}
                                    </span>
                                ))}
                            </CardFooter>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
}

function ProjectBody({ project }: { project: ProjectWithImage }) {
    return (
        <CardBody>
            <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-semibold sm:text-3xl">{project.title}</h3>
                {project.link && (
                    <ExternalLink
                        href={project.link}
                        aria-label={`${project.title} on GitHub`}
                        title="View on GitHub"
                        className="flex size-9 shrink-0 items-center justify-center rounded-full text-fg/70 transition-colors duration-200 hover:text-accent focus-visible:text-accent"
                    >
                        {/* The same GitHub icon and hover as the navbar's. */}
                        <SiGithub className="size-6" aria-hidden="true" />
                    </ExternalLink>
                )}
            </div>
            <p className="text-pretty leading-relaxed text-fg/85">{project.description}</p>
            {/* At least 16:9, and taller when this project has less text than the longest one. */}
            <ImageSlot
                src={project.image}
                alt={project.title}
                folder={assetFolders.project(project.id)}
                position={project.imagePosition}
                className="mt-2 aspect-video w-full grow rounded-xl"
                sizes="(min-width: 1024px) 520px, 90vw"
            />
        </CardBody>
    );
}
