/**
 * The Spotify player on the landing page shows one song per visit, cycling through the list:
 * each visit shows the next song after the one the visitor saw last time (a first visit starts
 * at a random one).
 */
export const spotifyConfig: SpotifyConfig = {
    /**
     * The songs, played in this order. To add one, paste its share link from
     * Spotify (Share → Copy Song Link) on a new line; to remove one, delete its line. The
     * comments are just labels so you can tell the links apart.
     */
    manualTracks: [
        "https://open.spotify.com/track/1EDJSktmcGoYEZxXAJXVTt", // Leather Coat · Don Toliver
        "https://open.spotify.com/track/4IAWZw00ZI9DLKDjesx86u", // Solar Eclipse · Drake, Don Toliver
        "https://open.spotify.com/track/5dYyoRxPWVaV36XSD49yGS", // New Bestie · Drake
        "https://open.spotify.com/track/2MjQmsRAUArE2GDwjsVew3", // GREEDY · Drake
        "https://open.spotify.com/track/4Z5KKoBGxpJo8YbDcGQXd5", // Secondhand · Don Toliver, Rema
    ],
};

export interface SpotifyConfig {
    manualTracks: string[];
}
