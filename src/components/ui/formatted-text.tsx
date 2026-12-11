import { Fragment } from "react";

/** Text from the content files where **double asterisks** mark words to show in bold. */
export function FormattedText({ text }: { text: string }) {
    // Splitting on the marked parts puts them at the odd positions.
    return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 === 1 ? (
            <strong key={i} className="font-semibold text-fg">
                {part}
            </strong>
        ) : (
            <Fragment key={i}>{part}</Fragment>
        ),
    );
}
