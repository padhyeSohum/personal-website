import type { IconType } from "react-icons";
import { SiGithub, SiGmail, SiInstagram, SiLinkedin } from "react-icons/si";

export interface Social {
    label: string;
    href: string;
    icon: IconType;
}

/** Social links, in the order they appear in the navbar and footer. */
export const socials: Social[] = [
    { label: "GitHub", href: "https://github.com/padhyeSohum", icon: SiGithub },
    { label: "LinkedIn", href: "https://linkedin.com/in/sohum-padhye", icon: SiLinkedin },
    { label: "Instagram", href: "https://www.instagram.com/sohum.padhye", icon: SiInstagram },
    { label: "Email", href: "mailto:sohum.padhye@gmail.com", icon: SiGmail },
];
