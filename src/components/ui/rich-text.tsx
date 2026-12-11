import { Fragment } from "react";

import type { RichText as RichTextValue } from "@/content/types";

import { Emphasis } from "./emphasis";

/** Renders text from the content files, with `{ emphasis: "..." }` parts glitching. */
export function RichText({ value }: { value: RichTextValue }) {
    return (
        <>
            {value.map((part, i) =>
                typeof part === "string" ? <Fragment key={i}>{part}</Fragment> : <Emphasis key={i}>{part.emphasis}</Emphasis>,
            )}
        </>
    );
}
