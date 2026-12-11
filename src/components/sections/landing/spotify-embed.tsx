"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";

interface SpotifyEmbedProps {
    /** Track IDs from `manualTracks` in src/config/spotify.ts. */
    trackIds: string[];
    className?: string;
}

/** Remembers the last song this browser was shown, so the next visit can show the one after it. */
const LAST_TRACK_KEY = "spotify-last-track";

/**
 * The song after the one this browser saw last time, or a random one on a first visit (or if
 * the last song has since been removed from the list).
 */
function nextTrack(ids: string[]): string | null {
    if (ids.length === 0) return null;
    let last: string | null = null;
    try {
        last = localStorage.getItem(LAST_TRACK_KEY);
    } catch {
        // Storage can be blocked (e.g. some private browsing modes); fall back to random.
    }
    const lastIndex = last ? ids.indexOf(last) : -1;
    const next = lastIndex === -1 ? ids[Math.floor(Math.random() * ids.length)] : ids[(lastIndex + 1) % ids.length];
    try {
        localStorage.setItem(LAST_TRACK_KEY, next);
    } catch {
        // Not remembered; the next visit just starts at a random song again.
    }
    return next;
}

/** A Spotify player showing one song per visit, cycling through the list (see src/config/spotify.ts). */
export function SpotifyEmbed({ trackIds, className }: SpotifyEmbedProps) {
    const [trackId, setTrackId] = useState<string | null>(null);
    // Picked once per page load, even if the effect runs twice (as it does in development).
    const picked = useRef<string | null>(null);

    // Picked after the first render so the server and browser agree on the initial HTML.
    useEffect(() => {
        picked.current ??= nextTrack(trackIds);
        setTrackId(picked.current);
    }, [trackIds]);

    if (trackIds.length === 0) return null;

    return (
        // Fixed height so nothing shifts while the player loads.
        <div className={cn("h-[152px] w-full max-w-md overflow-hidden rounded-xl bg-white/5", className)}>
            {trackId && (
                <iframe
                    title="Spotify player"
                    src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`}
                    width="100%"
                    height="152"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    className="border-0"
                />
            )}
        </div>
    );
}
