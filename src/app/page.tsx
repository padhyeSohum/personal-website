"use client";

import { useEffect, useState } from "react";

import { SiGithub, SiDevpost, SiLinkedin } from "react-icons/si";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

import Title from "@/components/title";

export default function Home() {
    const experienceArr = [
        {
            "name": "Development",
            "description": "I have been coding for about 5 years, and my experience has been great. Web development has always been a great passion of mine, and I'm also looking a lot into AI, specifically generative AI and reinforcement learning. Recently I've gained interests in app development and competitive programming, and I'm excited to see where that takes me!",
        },
        {
            "name": "Hackathons",
            "description": "My experience with hackathons has always been phenomenal. I have attended several hackathons and each of them helped me build and diversify my programming skills. Building things like an app to encourage community involvement and a food choice bot connected to a Raspberry Pi help me become a more well-rounded programmer.",
        },
        {
            "name": "SHAD OTU",
            "description": "In the summer of 2024, I attended a program called SHAD Canada at Ontario Tech University. This turned my summer into a learning-filled adventure as I tackled real-world problems affecting Canada, and built solutions to them with a team. Aside from that, I connected with professionals in various fields ranging from AI to environmental sustainability, and overall I had a great experience!",
        },
        {
            "name": "Extracurriculars",
            "description": "Aside from school and development, I'm very passionate about music. I play bass guitar in my school's jazz band (Gold Medalists!) and I have completed RCM Level 8 for Guitar.",
        },
    ]
    const socials = [
        {
            "link": "https://linkedin.com/in/sohum-padhye",
            "name": "linkedin",
            "color": "#3466C2",
            "icon": <SiLinkedin />,
            "otherColor": "blue-500",
        },
        {
            "link": "https://devpost.com/padhyeSohum",
            "name": "devpost",
            "color": "#153F55",
            "icon": <SiDevpost />,
            "otherColor": "blue-800",
        },
        {
            "link": "https://github.com/padhyeSohum",
            "name": "github",
            "color": "#777777",
            "icon": <SiGithub />,
            "otherColor": "slate-900",
        },
    ]

    const [scrollDirection, setScrollDirection] = useState<"up" | "down">("up");
    const [lastScrollY, setLastScrollY] = useState(0);
    const [curExperience, setCurExperience] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > lastScrollY) {
                setScrollDirection("down");
            } else if (currentScrollY < lastScrollY) {
                setScrollDirection("up");
            }

            setLastScrollY(currentScrollY);
        }

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        }
    }, [lastScrollY])

    return (
        <div className="flex w-full flex-col place-items-center justify-center relative">
            <div className="flex w-full h-screen flex-col place-items-center justify-center relative">
                <div className="text-center my-28">
                    <h1 className="text-center flex flex-wrap justify-center gap-x-8 text-5xl"><Title content="Sohum" /> <Title content="Padhye" /></h1>
                    <p className="mt-8 mb-12 text-2xl">High-School Developer Based in Ontario, Canada</p>
                    <a className="transition-all duration-200 px-6 py-4 rounded-xl border-[#404040] hover:border-white border-2 bg-[#303030] hover:bg-[#404040] uppercase tracking-widest font-bold" href="/Sohum_Padhye_Resume.pdf" target="_blank">View my Resume</a>
                </div>
                <a className="rounded-full bg-[#282828] text-4xl shadow-[0_0_30px_rgba(255,255,255,0.2)]" href="#experiences"><MdOutlineKeyboardArrowDown /></a>
                
            </div>
            <div id="experiences" className="w-full flex flex-col place-items-center">
                <h1 className="text-center flex flex-wrap justify-center uppercase text-white text-4xl"><Title content="Experience"/></h1>
                <div className="grid grid-cols-2 gap-2 mt-4 w-3/4 transition-all">
                    {experienceArr.map((data, i) => (
                        <button 
                            key={i} 
                            className="p-4 font-bold text-sm bg-[#303030] rounded-xl border-2 transition-all duration-200"
                            style={{ "borderColor": curExperience === i ? "white" : "#404040"}}
                            onClick={() => setCurExperience(i)}
                        >{data.name}</button>
                    ))}
                </div>
                <div className="border-white border-2 rounded-xl w-3/4 my-8 p-4 bg-[#303030] transition-all duration-200">
                    <h2 className="text-2xl uppercase font-bold mb-4 transition-all duration-200">{experienceArr[curExperience].name}</h2>
                    <p className="transition-all duraiton-200">{experienceArr[curExperience].description}</p>
                </div>
            </div>
            <div className="my-12"></div>
            <div className="fixed bottom-0 border-0 border-b-8 border-[#181818] w-full flex justify-center before:mt-[50px]">
                <div 
                    className="w-max h-full flex justify-evenly gap-4 text-3xl px-6 pt-6 pb-4 bg-[#181818] rounded-t-lg transition-all duration-500"
                    style={{"transform": `translateY(${scrollDirection === "up" ? "0%" : "100%"})`}}
                >
                    {socials.map((data, i) => 
                        <a 
                            key={i} 
                            href={data.link}
                            target="_blank"
                            className={`transition-all duration-200`} 
                            aria-description={data.name} 
                            onMouseEnter={(e) => e.currentTarget.style.color = data.color}
                            onMouseLeave={(e) => e.currentTarget.style.color = ""}
                        >{data.icon}</a>
                    )}
                </div>
            </div>
        </div>
    );
}