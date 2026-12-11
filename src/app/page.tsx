import { Fragment, type ReactNode } from "react";

// "More About Me" is hidden for now; uncomment this, the next import and its entry below to bring it back.
// import { About } from "@/components/sections/about/about";
import { Experience } from "@/components/sections/experience/experience";
import { Landing } from "@/components/sections/landing/landing";
import { Projects } from "@/components/sections/projects/projects";
import { SelectionProvider } from "@/components/sections/selection";
import { Stack } from "@/components/sections/stack/stack";
import { assetFolders } from "@/config/assets";
import { sections, type SectionId } from "@/config/sections";
import { spotifyConfig } from "@/config/spotify";
// import { aboutBlurbs } from "@/content/about";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { stack, stackGroups } from "@/content/stack";
import { firstImage, firstPdf } from "@/lib/public-files";
import { toTrackIds } from "@/lib/spotify";

export default function Home() {
    // Images are looked up in public/ here on the server (see src/config/assets.ts).
    const content: Record<SectionId, ReactNode> = {
        home: (
            <Landing
                portrait={firstImage(assetFolders.portrait)}
                resume={firstPdf(assetFolders.resume)}
                spotifyTrackIds={toTrackIds(spotifyConfig.manualTracks)}
            />
        ),
        experience: <Experience jobs={experience} tools={stack} />,
        stack: <Stack items={stack} groups={stackGroups} jobs={experience} projects={projects} />,
        projects: (
            <Projects projects={projects.map((project) => ({ ...project, image: firstImage(assetFolders.project(project.id)) }))} />
        ),
        about: null,
        // about: (
        //     <About
        //         fullBody={firstImage(assetFolders.fullBody)}
        //         blurbs={aboutBlurbs.map((blurb) => ({ ...blurb, image: firstImage(assetFolders.aboutBlurb(blurb.id)) }))}
        //     />
        // ),
    };

    // Sections render in the order listed in src/config/sections.ts.
    return (
        <SelectionProvider>
            {sections.map(({ id }) => (
                <Fragment key={id}>{content[id]}</Fragment>
            ))}
        </SelectionProvider>
    );
}
