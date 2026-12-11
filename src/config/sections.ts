/**
 * The sections of the page, in the order they appear (src/app/page.tsx follows this list).
 *
 * - `id`: the anchor used in links (#experience).
 * - `label`: the short name, used by the landing page's scroll-down arrow ("Scroll to ...").
 * - `title`: the heading shown at the top of the section (the landing page has none).
 */
export const sections = [
    { id: "home", label: "Home", title: null },
    { id: "experience", label: "Experience", title: "Experience" },
    { id: "stack", label: "Stack", title: "My Stack" },
    { id: "projects", label: "Projects", title: "Projects" },
    // Hidden for now: commented out in src/app/page.tsx.
    { id: "about", label: "About", title: "More About Me" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export function getSection(id: SectionId) {
    return sections.find((section) => section.id === id)!;
}

/** The section right after `id`, used by the landing page's scroll-down arrow. */
export function getNextSection(id: SectionId) {
    const index = sections.findIndex((section) => section.id === id);
    return sections[index + 1] ?? null;
}
