import type { AnchorHTMLAttributes } from "react";

type ExternalLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel">;

/** A link that leaves the site. Always opens in a new tab. */
export function ExternalLink(props: ExternalLinkProps) {
    return <a {...props} target="_blank" rel="noopener noreferrer" />;
}
