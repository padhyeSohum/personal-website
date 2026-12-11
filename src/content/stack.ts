import type { StackGroup, StackItem } from "./types";

/** The groups in the stack list, in order. (A new group's id also goes in StackGroupId in types.ts.) */
export const stackGroups: StackGroup[] = [
    { id: "languages", label: "Languages" },
    { id: "embedded", label: "Embedded & firmware" },
    { id: "frameworks", label: "Frameworks" },
    { id: "tools", label: "Developer tools" },
    { id: "libraries", label: "Libraries" },
    { id: "databases", label: "Databases" },
];

/**
 * Languages and tools, in this order within each group of the stack list.
 *
 * `usedIn` lists where each was used, shown when the tool is clicked. A job's title or a
 * project's title becomes a link to it (and a job's tools show on its timeline card); anything
 * else, like "Course work", is shown as plain text.
 */
export const stack: StackItem[] = [
    { name: "C", group: "languages", usedIn: ["Firmware Subteam Member", "Course work"] },
    { name: "Python", group: "languages", usedIn: ["NAVI", "Mario RL Agent", "Course work"] },
    { name: "JavaScript/TypeScript", group: "languages", usedIn: ["FraserPay"] },
    { name: "C++", group: "languages", usedIn: ["Competitive programming"] },

    { name: "STM32", group: "embedded", usedIn: ["Firmware Subteam Member"] },
    { name: "I2C", group: "embedded", usedIn: ["Firmware Subteam Member"] },
    { name: "STM32CubeMX", group: "embedded", usedIn: ["Firmware Subteam Member"] },
    { name: "Altium", group: "embedded", usedIn: ["Firmware Subteam Member"] },
    { name: "HIL testing", group: "embedded", usedIn: ["Firmware Subteam Member"] },

    { name: "React", group: "frameworks", usedIn: ["FraserPay"] },
    { name: "Node.js", group: "frameworks", usedIn: ["Personal projects"] },
    { name: "Next.js", group: "frameworks", usedIn: ["Personal projects"] },
    { name: "Vite", group: "frameworks", usedIn: ["FraserPay"] },

    { name: "Git", group: "tools", usedIn: ["FraserPay", "NAVI", "Mario RL Agent"] },
    { name: "Docker", group: "tools", usedIn: ["Firmware Subteam Member"] },

    { name: "TensorFlow", group: "libraries", usedIn: ["Personal projects"] },
    { name: "PyTorch", group: "libraries", usedIn: ["Mario RL Agent"] },

    { name: "Firebase", group: "databases", usedIn: ["FraserPay"] },
    { name: "MongoDB", group: "databases", usedIn: ["Personal projects"] },
    { name: "MySQL", group: "databases", usedIn: ["Course work"] },
];
