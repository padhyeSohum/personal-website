/*
 * Yellow accent borders for clickable things (job cards, project cards, the resume button).
 * Three steps, each a little brighter: hovered, selected, and hovered while selected.
 * Keyboard focus looks the same as hover. Combine with a `border` width class and a transition.
 */

/** Hover / focus on something that isn't selected. Pair with your own resting border colour. */
export const accentBorderHover = "hover:border-accent/40 focus-visible:border-accent/40";

/** A selected item, brightest while hovered. Use instead of a resting border colour. */
export const accentBorderSelected = "border-accent/70 hover:border-accent focus-visible:border-accent";
