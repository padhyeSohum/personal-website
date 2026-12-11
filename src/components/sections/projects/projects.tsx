"use client";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { Project } from "@/content/types";

import { useSelectedProject } from "../selection";

import { ProjectDetails } from "./project-details";
import { ProjectFan } from "./project-fan";

export interface ProjectWithImage extends Project {
    image: string | null;
}

/**
 * The selected project's details on the left, the fanned project cards on the right.
 * On smaller screens the fan comes first so you pick a card, then read about it.
 */
export function Projects({ projects }: { projects: ProjectWithImage[] }) {
    const [selected, setSelected] = useSelectedProject();

    return (
        <Section id="projects">
            <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <ProjectFan projects={projects} selected={selected} onSelect={setSelected} className="lg:order-2" />
                <ProjectDetails projects={projects} selected={selected} className="lg:order-1" />
            </Container>
        </Section>
    );
}
