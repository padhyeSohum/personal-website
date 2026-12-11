/** Spotify helpers for the landing page's player. */

/** Accepts a share link (https://open.spotify.com/track/<id>?si=...), a URI or a bare ID. */
export function toTrackId(value: string): string | null {
    const trimmed = value.trim();
    const match = trimmed.match(/track[/:]([A-Za-z0-9]{22})/);
    if (match) return match[1];
    return /^[A-Za-z0-9]{22}$/.test(trimmed) ? trimmed : null;
}

export function toTrackIds(values: string[]): string[] {
    return values.map(toTrackId).filter((id): id is string => id !== null);
}

