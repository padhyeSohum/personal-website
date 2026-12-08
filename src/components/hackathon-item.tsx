import { useState } from "react";
import Image from "next/image";

interface HackathonItemProps {
    name: string,
    link: string,
    color: string,
    displayName: string,
}

export default function HackathonItem({ name, link, color, displayName }: HackathonItemProps) {

    const [showText, setShowText] = useState<boolean>();
    
    return (
        <a 
            className="font-bold text-sm sm:text-xl break-words relative w-full h-full flex justify-center place-items-center" 
            style={{ backgroundColor: color }}
            href={link}
            onMouseOver={() => setShowText(true)}
            onMouseLeave={() => setShowText(false)}
            target="_blank"
        >
            <div style={{ animation: `${showText ? "dropIn" : "dropOut"} 0.25s ease forwards` }} className="absolute opacity-0 w-full h-full flex justify-center place-items-center px-1 text-center bg-[#445570ec] text-white">{displayName}</div>
            <Image height={100} width={100} src={`/hackathons/${name}.png`} alt={displayName}/>
        </a>
    )
}