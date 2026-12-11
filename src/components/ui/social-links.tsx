import { socials } from "@/config/socials";
import { cn } from "@/lib/cn";

import { ExternalLink } from "./external-link";

/** Icon links to every social in src/config/socials.ts. They turn the accent yellow on hover. */
export function SocialLinks({ className }: { className?: string }) {
    return (
        <ul className={cn("flex items-center gap-1", className)}>
            {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                    <ExternalLink
                        href={href}
                        aria-label={label}
                        title={label}
                        className="flex size-9 items-center justify-center rounded-full text-fg/70 transition-colors duration-200 hover:text-accent focus-visible:text-accent"
                    >
                        <Icon className="size-[1.05rem]" aria-hidden="true" />
                    </ExternalLink>
                </li>
            ))}
        </ul>
    );
}
