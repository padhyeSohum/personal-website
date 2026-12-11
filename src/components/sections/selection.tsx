"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface SelectionValue {
    /** Index of the project shown in Projects. */
    project: number;
    selectProject: (index: number) => void;
    /** The tool whose "Used in" list is open in My Stack, if any. */
    tool: string | null;
    openTool: (name: string | null) => void;
}

const SelectionContext = createContext<SelectionValue | null>(null);

/**
 * Page-wide picks that one section can change from another: the stack's "Used in" links pick a
 * project, and the experience timeline's tool chips open a tool in the stack.
 */
export function SelectionProvider({ children }: { children: ReactNode }) {
    const [project, selectProject] = useState(0);
    const [tool, openTool] = useState<string | null>(null);
    const value = useMemo(() => ({ project, selectProject, tool, openTool }), [project, tool]);

    return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>;
}

function useSelection(): SelectionValue {
    const value = useContext(SelectionContext);
    if (!value) throw new Error("Wrap the page in <SelectionProvider>.");
    return value;
}

/** The project shown in Projects, and a function to show another, like useState. */
export function useSelectedProject(): [number, (index: number) => void] {
    const { project, selectProject } = useSelection();
    return [project, selectProject];
}

/** The tool open in My Stack (or null), and a function to open another or close it. */
export function useOpenTool(): [string | null, (name: string | null) => void] {
    const { tool, openTool } = useSelection();
    return [tool, openTool];
}
