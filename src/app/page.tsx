"use client";

import { SiGithub, SiDevpost, SiLinkedin } from "react-icons/si";
import Name from "@/components/name";

export default function Home() {
    const fName = Array.from('Sohum');
    const lName = Array.from('Padhye');

    const socials = [
        {
            'link': 'https://linkedin.com/in/sohum-padhye',
            'name': 'linkedin',
            'color': '#3466C2',
            'icon': <SiLinkedin />,
            'otherColor': 'blue-500',
        },
        {
            'link': 'https://devpost.com/padhyeSohum',
            'name': 'devpost',
            'color': '#153F55',
            'icon': <SiDevpost />,
            'otherColor': 'blue-800',
        },
        {
            'link': 'https://github.com/padhyeSohum',
            'name': 'github',
            'color': '#777777',
            'icon': <SiGithub />,
            'otherColor': 'slate-900',
        },
    ]

    return (
        <div className="flex w-full h-screen flex-col place-items-center justify-center overflow-hidden relative">
            <h1 className="text-center flex flex-wrap justify-center gap-x-8"><Name name="Sohum"/> <Name name="Padhye"/></h1>
            <div className="absolute bottom-0 border-0 border-b-8 border-[#181818] w-full flex justify-center">
                <div className="w-max h-full flex justify-evenly gap-4 text-3xl px-6 pt-6 pb-4 bg-[#181818] rounded-t-lg">
                    {socials.map((data, i) => 
                        <a 
                            key={i} 
                            href={data.link}
                            target="_blank"
                            className={`transition-all duration-200`} 
                            aria-description={data.name} 
                            onMouseEnter={(e) => e.currentTarget.style.color = data.color}
                            onMouseLeave={(e) => e.currentTarget.style.color = ''}
                        >{data.icon}</a>
                    )}
                </div>
            </div>
        </div>
    );
}