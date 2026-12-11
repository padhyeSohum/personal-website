import type { Job, Project } from "@/content/types";

/*
 * Matching the names in a stack item's `usedIn` (src/content/stack.ts) to jobs and projects.
 * A name matches a project by its title, and a job by its title or "Job title @ Company".
 * Capitals and surrounding spaces don't matter.
 */

const normalize = (text: string) => text.trim().toLowerCase();

export function isProject(name: string, project: Project): boolean {
    return normalize(name) === normalize(project.title);
}

export function isJob(name: string, job: Job): boolean {
    const key = normalize(name);
    return key === normalize(job.title) || key === normalize(`${job.title} @ ${job.company}`);
}

/** The id of a job's card in the experience timeline, for links that jump to it. */
export function jobAnchor(index: number): string {
    return `job-${index + 1}`;
}
