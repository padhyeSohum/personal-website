import { Container } from "@/components/ui/container";
import { SocialLinks } from "@/components/ui/social-links";
import { footer } from "@/content/footer";

/** The closing message, with the social links beside it (below it on phones). */
export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-ink/60 backdrop-blur-md">
            <Container className="flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between sm:gap-10 sm:py-16">
                <p className="max-w-2xl text-pretty text-xl font-medium leading-snug sm:text-2xl">{footer.message}</p>
                <SocialLinks className="-ml-2 shrink-0 sm:-mr-2 sm:ml-0" />
            </Container>
        </footer>
    );
}
