import type { AboutBlurb } from "./types";

/**
 * The text boxes in "More About Me", top to bottom.
 * Each box's small image goes in public/images/about/<id>/.
 */
export const aboutBlurbs: AboutBlurb[] = [
    {
        id: "blurb-1",
        title: "Placeholder Title",
        text: "Placeholder text about yourself. Write about something you love doing outside of school or work.",
    },
    {
        id: "blurb-2",
        title: "Placeholder Title",
        text: "Placeholder text about yourself. A hobby, a goal, or a story people should know about you.",
    },
    {
        id: "blurb-3",
        title: "Placeholder Title",
        text: "Placeholder text about yourself. Anything else you'd want someone to know before meeting you.",
    },
];
