import { FiChevronDown } from "react-icons/fi";

/** A softly bobbing arrow that jumps to the next section. */
export function ScrollPrompt({ targetId, label }: { targetId: string; label: string }) {
    return (
        <a
            href={`#${targetId}`}
            aria-label={`Scroll to ${label}`}
            className="mx-auto flex size-11 items-center justify-center rounded-full border border-white/15 text-fg/60 transition-colors hover:border-white/30 hover:text-fg motion-safe:animate-nudge"
        >
            <FiChevronDown className="size-5" aria-hidden="true" />
        </a>
    );
}
