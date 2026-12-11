/**
 * Text that can contain emphasized words. Plain strings render normally; `{ emphasis: "..." }`
 * renders with the glitch effect in Menlo.
 *
 * Example: ["Hi there! I'm ", { emphasis: "Sohum" }]
 */
export type RichText = Array<string | { emphasis: string }>;

export interface Job {
    title: string;
    company: string;
    /** E.g. "Oct 2026 – Present". */
    dateRange: string;
    /** A short paragraph. Wrap words in **double asterisks** to make them bold. */
    description: string;
}

/** The groups in the stack list (their names and order are in src/content/stack.ts). */
export type StackGroupId = "languages" | "embedded" | "frameworks" | "tools" | "libraries" | "databases";

export interface StackGroup {
    id: StackGroupId;
    label: string;
}

export interface StackItem {
    name: string;
    /** Which group of the stack list it's in. */
    group: StackGroupId;
    /**
     * Projects and jobs it was used in. Write each one exactly as the project's or job's title
     * (or "Job title @ Company" if two jobs share a title) and the stack list links to it.
     * Leave it empty if it isn't in any listed job or project.
     */
    usedIn: string[];
}

export interface Project {
    /** Also the image folder name: public/images/projects/<id>/ */
    id: string;
    title: string;
    description: string;
    techStack: string[];
    /** Optional link to the project's GitHub repo, shown as a GitHub icon next to the title. */
    link?: string;
    /**
     * Which part of the image to keep when it's cropped to fit, as a CSS object-position, e.g.
     * "bottom" or "center 80%". Leave it out to keep the middle.
     */
    imagePosition?: string;
}

export interface AboutBlurb {
    /** Also the image folder name: public/images/about/<id>/ */
    id: string;
    title: string;
    text: string;
}
