import fs from "node:fs";
import path from "node:path";

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg"];

/**
 * URLs of the files in `public/<folder>` with one of `extensions`, sorted by name.
 * Runs on the server only (at build time, or on each request in dev), so new files show up
 * after a rebuild or a refresh of the dev server's page.
 */
export function listPublicFiles(folder: string, extensions: string[]): string[] {
    const dir = path.join(process.cwd(), "public", folder);

    let names: string[];
    try {
        names = fs.readdirSync(dir);
    } catch {
        return [];
    }

    return names
        .filter((name) => !name.startsWith(".") && extensions.includes(path.extname(name).toLowerCase()))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .map((name) => `/${folder}/${encodeURIComponent(name)}`);
}

export function listImages(folder: string): string[] {
    return listPublicFiles(folder, IMAGE_EXTENSIONS);
}

/** The first image in a single-image folder, or null if the folder is empty. */
export function firstImage(folder: string): string | null {
    return listImages(folder)[0] ?? null;
}

export function firstPdf(folder: string): string | null {
    return listPublicFiles(folder, [".pdf"])[0] ?? null;
}
