import { accentBorderHover } from "@/components/ui/accent-border";
import { BorderTrail } from "@/components/ui/border-trail";
import { Container } from "@/components/ui/container";
import { ExternalLink } from "@/components/ui/external-link";
import { ImageSlot } from "@/components/ui/image-slot";
import { RichText } from "@/components/ui/rich-text";
import { assetFolders } from "@/config/assets";
import { getNextSection } from "@/config/sections";
import { landing } from "@/content/landing";
import { cn } from "@/lib/cn";

import { ScrollPrompt } from "./scroll-prompt";
import { SpotifyEmbed } from "./spotify-embed";

interface LandingProps {
    portrait: string | null;
    resume: string | null;
    /** Track IDs for the Spotify player. */
    spotifyTrackIds: string[];
}

/**
 * First screen: greeting, subtitle and Spotify on the left; portrait and resume on the right.
 * On smaller screens they stack, with everything centred.
 */
export function Landing({ portrait, resume, spotifyTrackIds }: LandingProps) {
    const next = getNextSection("home");

    return (
        <section id="home" className="flex min-h-svh flex-col pb-8 pt-16">
            <Container className="flex flex-1 flex-col items-center justify-center gap-12 py-12 md:flex-row md:justify-between md:gap-16">
                <div className="flex w-full max-w-xl flex-col items-center gap-5 text-center md:items-start md:text-left">
                    <h1 className="text-pretty text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                        <RichText value={landing.greeting} />
                    </h1>
                    <p className="text-pretty text-lg text-fg/70 sm:text-xl">{landing.subtitle}</p>
                    <SpotifyEmbed trackIds={spotifyTrackIds} className="mt-3" />
                </div>

                <div className="flex shrink-0 flex-col items-center gap-5">
                    <div className="relative rounded-[2.5rem]">
                        <ImageSlot
                            src={portrait}
                            alt="Portrait of Sohum"
                            folder={assetFolders.portrait}
                            className="aspect-square w-60 rounded-[2.5rem] sm:w-72 lg:w-80"
                            sizes="(min-width: 1024px) 320px, (min-width: 640px) 288px, 240px"
                            priority
                        />
                        <BorderTrail />
                    </div>
                    {resume && (
                        <ExternalLink
                            href={resume}
                            className={cn(
                                "flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-6 py-2.5 font-medium transition-colors hover:bg-white/10",
                                accentBorderHover,
                            )}
                        >
                            {landing.resumeLabel}
                        </ExternalLink>
                    )}
                </div>
            </Container>

            {next && <ScrollPrompt targetId={next.id} label={next.label} />}
        </section>
    );
}
