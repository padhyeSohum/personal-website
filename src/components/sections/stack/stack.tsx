import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { Job, Project, StackGroup, StackItem } from "@/content/types";
import { isJob, isProject, jobAnchor } from "@/lib/usage";

import { StackList, type StackListGroup, type Usage } from "./stack-list";

interface StackProps {
    items: StackItem[];
    groups: StackGroup[];
    /** Used to turn "Used in" names into links to the matching job or project. */
    jobs: Job[];
    projects: Project[];
}

/** Every tool at a glance, grouped. */
export function Stack({ items, groups, jobs, projects }: StackProps) {
    const listGroups: StackListGroup[] = groups
        .map(({ id, label }) => ({
            id,
            label,
            items: items
                .filter((item) => item.group === id)
                .map(({ name, usedIn }) => ({ name, usedIn: usedIn.map((usage) => findUsage(usage, jobs, projects)) })),
        }))
        .filter((group) => group.items.length > 0);

    return (
        <Section id="stack">
            <Container>
                <StackList groups={listGroups} />
            </Container>
        </Section>
    );
}

/** Turns a "Used in" name into a link to the matching project or job (see src/lib/usage.ts). */
function findUsage(name: string, jobs: Job[], projects: Project[]): Usage {
    const project = projects.findIndex((item) => isProject(name, item));
    if (project !== -1) return { name, kind: "Project", href: "#projects", projectIndex: project };

    const job = jobs.findIndex((item) => isJob(name, item));
    if (job !== -1) return { name, kind: "Experience", href: `#${jobAnchor(job)}` };

    return { name };
}
