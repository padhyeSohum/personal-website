import type { Job } from "./types";

/**
 * Jobs, top to bottom in the timeline (newest first). The tools shown under each company name
 * come from the `usedIn` lists in src/content/stack.ts.
 *
 * Descriptions are short, casual paragraphs in your own voice, not resume bullets.
 */
export const experience: Job[] = [
    {
        title: "Firmware Subteam Member",
        company: "University of Waterloo Formula Electric (Formula SAE Team)",
        dateRange: "Oct 2026 – Present",
        description:
            "I'm building the radio system that lets the driver and crew talk to each other, using an STM32, an audio CODEC and a transceiver. I also figured out how to wire a 12V TSSI light from our BMU and HIL schematics in Altium, and wrote HIL firmware and serial CLI commands to test the BMU's fault states without the light. Along the way I've gotten comfortable with STM32CubeMX, register-level C and I2C.",
    },
    {
        title: "Lead Assistant Teacher",
        company: "Spirit of Math Schools",
        dateRange: "Sep 2022 – Jun 2026",
        description:
            "I helped over 100 students get the hang of topics like differentiation, integration and series. As a lead, I looked after a team of 7 assistant teachers and helped them build their communication and teaching skills. I also worked with the campus principals to keep the admin side on track and make sure parents got the support they needed.",
    },
    {
        title: "Coding Instructor",
        company: "Code Ninjas",
        dateRange: "Jul 2023 – Aug 2025",
        description:
            "I taught 50+ kids the basics of programming and the logical thinking behind it. Everyone was at a different level, so I adapted how I taught each student, which kept them a lot more engaged. I also helped them come up with and build their own interactive projects.",
    },
];
