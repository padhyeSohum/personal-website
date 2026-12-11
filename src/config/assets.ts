/**
 * Where each image slot lives inside `public/`. Drop a file into the folder and it's picked
 * up automatically (see src/lib/public-files.ts); the filename doesn't matter. Slots that
 * show one image use the first file alphabetically.
 */
export const assetFolders = {
    /** 10–20 background slideshow images, any aspect ratio. */
    background: "images/background",
    /** One square photo of your face, shown on the landing page. */
    portrait: "images/portrait",
    /** One large full-body photo, shown in More About Me. */
    fullBody: "images/about/full-body",
    /** One image per project. `id` matches the project's `id` in src/content/projects.ts. */
    project: (id: string) => `images/projects/${id}`,
    /** One small image per About Me text box. `id` matches the blurb's `id` in src/content/about.ts. */
    aboutBlurb: (id: string) => `images/about/${id}`,
    /** Your resume PDF. */
    resume: "resume",
};
