import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { ImageSlot } from "@/components/ui/image-slot";
import { Section } from "@/components/ui/section";
import { assetFolders } from "@/config/assets";
import type { AboutBlurb } from "@/content/types";

interface AboutProps {
    /** Full-body photo shown on the right. */
    fullBody: string | null;
    blurbs: Array<AboutBlurb & { image: string | null }>;
}

/** Text boxes with small images on the left, a large full-body photo on the right. */
export function About({ fullBody, blurbs }: AboutProps) {
    return (
        <Section id="about">
            <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16">
                <div className="flex flex-col gap-6">
                    {blurbs.map((blurb) => (
                        <Card key={blurb.id}>
                            <div className="flex items-start gap-5 p-6 sm:gap-6 sm:p-8">
                                <ImageSlot
                                    src={blurb.image}
                                    alt=""
                                    folder={assetFolders.aboutBlurb(blurb.id)}
                                    className="size-20 shrink-0 rounded-xl sm:size-24"
                                    sizes="96px"
                                    compact
                                />
                                <div className="min-w-0">
                                    <h3 className="text-lg font-semibold">{blurb.title}</h3>
                                    <p className="mt-2 text-pretty leading-relaxed text-fg/80">{blurb.text}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                <ImageSlot
                    src={fullBody}
                    alt="Full-body photo of Sohum"
                    folder={assetFolders.fullBody}
                    className="mx-auto aspect-[2/3] w-full max-w-sm rounded-3xl lg:sticky lg:top-24 lg:max-w-none"
                    sizes="(min-width: 1024px) 384px, 90vw"
                />
            </Container>
        </Section>
    );
}
