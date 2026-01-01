"use client";

import { useState } from "react";

import { SiGithub, SiLinkedin, SiDevpost, SiGmail, SiMedium } from "react-icons/si";
import { SlFolder } from "react-icons/sl";

import Title from "@/components/title";

import GridItem from "@/components/grid-item";
import HackathonItem from "@/components/hackathon-item";
import Marquee from "@/components/marquee";
import MarqueeItem from "@/components/marquee-item";

export default function Home() {

    const socials = [
        {
            "link": "https://github.com/padhyeSohum",
            "color": "#000000",
            "icon": <SiGithub />
        },
        {
            "link": "https://linkedin.com/in/sohum-padhye",
            "color": "#3466C2",
            "icon": <SiLinkedin />
        },
        {
            "link": "https://devpost.com/padhyeSohum",
            "color": "#153F55",
            "icon": <SiDevpost />
        },
        {
            "link": "https://medium.com/@sohum-padhye",
            "color": "#000000",
            "icon": <SiMedium />
        },
        {
            "link": "mailto:sohum.padhye@gmail.com",
            "color": "#E92004",
            "icon": <SiGmail />
        },
    ]

    const hackathons = [
        {
            "name": "hackthenorth",
            "link": "https://hackthenorth.com/",
            "color": "#3A7EAB",
            "displayName": "Hack the North",
        },
        {
            "name": "genaigenesis",
            "link": "https://genaigenesis.ca/",
            "color": "#A05BDD",
            "displayName": "GenAI Genesis",
        },
        {
            "name": "jamhacks",
            "link": "https://www.jamhacks.ca/",
            "color": "#6E0FA0",
            "displayName": "JAMHacks",
        },
        {
            "name": "hack404",
            "link": "https://hack404.dev/",
            "color": "#5455D5",
            "displayName": "Hack404",
        },
        {
            "name": "nsbehacks",
            "link": "https://nsbehacksuoft.ca/",
            "color": "#291D31",
            "displayName": "NSBE Hacks",
        },
        {
            "name": "fraserhacks",
            "link": "https://www.fraserhacks.ca/",
            "color": "#A45CDC",
            "displayName": "FraserHacks",
        },
    ]

    const stack = [
        [
            {
                "name": "python",
                "displayName": "Python",
            },
            {
                "name": "cpp",
                "displayName": "C++",
            },
            {
                "name": "html",
                "displayName": "HTML",
            },
            {
                "name": "css",
                "displayName": "CSS",
            },
            {
                "name": "javascript",
                "displayName": "JavaScript",
            },
            {
                "name": "typescript",
                "displayName": "TypeScript",
            },
            {
                "name": "csharp",
                "displayName": "C#",
            },
        ],
        [
            {
                "name": "react",
                "displayName": "React"
            },
            {
                "name": "nextjs",
                "displayName": "NextJS"
            },
            {
                "name": "firebase",
                "displayName": "Firebase"
            },
            {
                "name": "mongodb",
                "displayName": "MongoDB"
            },
            {
                "name": "supabase",
                "displayName": "Supabase"
            },
            {
                "name": "framer",
                "displayName": "Framer Motion"
            },
            {
                "name": "unity",
                "displayName": "Unity"
            },
            {
                "name": "gcp",
                "displayName": "Google Cloud Platform"
            },
            {
                "name": "git",
                "displayName": "Git"
            },
            {
                "name": "pytorch",
                "displayName": "PyTorch"
            },
            {
                "name": "tensorflow",
                "displayName": "TensorFlow",
            },
        ]
    ]

    const projects = [
        {
            "name": "Digital Announcements System",
            "description": "Using ReactJS, I co-created an end-to-end announcements system on my school's website. This project made creating and approving announcements much easier for both students and teachers.",
            "imageName": "announcements.png",
            "link": "https://github.com/JohnfraserSAC/johnfrasersac",
        },
        {
            "name": "FraserPay Loyalty System",
            "description": "On an existing platform for making school purchases during events (FraserPay), I created a loyalty system for users to redeem points at SAC events.",
            "imageName": "fraserpay.png",
            "link": "https://github.com/padhyeSohum/fraserpay-sac",
        },
        {
            "name": "Super Mario Bot",
            "description": "Using a Double-Q network, I created, trained, and tracked a bot that can play Super Mario Bros. on the OpenAI Gym virtual environment.",
            "imageName": "mario.gif",
            "link": "https://github.com/padhyeSohum/SuperMarioBrosRL",
        },
        {
            "name": "NAVI",
            "description": "Using OpenCV, Selenium, and Gemini API, I worked with a team to create an application where users with disabilities can more easily navigate their computers and the internet.",
            "imageName": "navi.png",
            "link": "https://dorahacks.io/buidl/26361",
        },
    ]

    const [selectedProject, setSelectedProject] = useState(0);
    const [prevProject, setPrevProject] = useState(0);
    // const [projectColorArr, setProjectColorArr] = useState()

    function handleProjectChange(n: number) {
        setPrevProject(selectedProject);
        setSelectedProject(n);
    }

    const animateCascadeDelay = 62;
    const animateDelayConstant = 500;

    return (
        <div className="flex w-full flex-col place-items-center justify-center relative h-screen selection:bg-white selection:text-black">
            <div className="w-[90%] h-[90%] grid-cols-12 grid-rows-10 gap-4 grid">
                <div className="col-span-6 row-span-3"><GridItem animationDelay={4*animateCascadeDelay + animateDelayConstant}>
                    <div className="w-full h-full grid grid-cols-3">
                        <div className="w-full h-full bg-[#506485] p-2 shadow-[0_0_20px_rgba(0,0,0,0.45)] z-30 border-r-[1px] border-r-[#445570]">
                            <div className="font-semibold flex place-items-center">Projects<span className="select-none">&nbsp;&nbsp;</span> <span className="font-extrabold"><SlFolder /></span></div>
                            
                            <div className="w-full mt-2 flex flex-col gap-y-2 overflow-auto">
                                {
                                    projects.map((project, i) => (
                                        <button
                                            className="text-left p-2 w-full rounded-lg overflow-ellipsis bg-[#566D91] hover:bg-[#657FA8] transition-all duration-200" 
                                            style={{ backgroundColor: i == selectedProject ? "#738FBD" : "" }} 
                                            key={i} 
                                            onClick={() => handleProjectChange(i)}
                                        >
                                            {project.name}
                                        </button>
                                    ))
                                }
                            </div>
                        </div>

                        <div className="relative overflow-hidden w-full h-full bg-[#445570] flex justify-center place-items-center z-20 shadow-[0_0_20px_rgba(0,0,0,0.45)]">
                            <div className="absolute inset-0 z-0">
                                <div className="w-full h-full flex flex-col justify-between bg-[#445570] place-items-start shadow-[0_0_20px_rgba(0,0,0,0.45)]">
                                    <code className="text-xs bg-black/40 p-1">{projects[prevProject].name}/image.png</code>                                        
                                    <div className="w-full h-full flex justify-center place-items-center shadow-md overflow-hidden">
                                        {projects[prevProject].imageName != "" && (
                                            <img className="w-[85%] h-[85%] object-cover" src={`/projects/${projects[prevProject].imageName}`} />
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div key={selectedProject} className="-translate-x-full absolute inset-0 z-10 animate-slideIn" style={{ animationDelay: "0" }}>
                                <div className="w-full h-full flex flex-col justify-between bg-[#445570] place-items-start shadow-[0_0_20px_rgba(0,0,0,0.45)]">
                                    <code className="text-xs bg-black/40 p-1">{projects[selectedProject].name}/image.png</code>
                                    <div className="w-full h-full flex justify-center place-items-center shadow-md overflow-hidden">
                                        {
                                            projects[selectedProject].imageName != "" ? (
                                                <img className="w-[85%] h-[85%] object-cover" src={`/projects/${projects[selectedProject].imageName}`} alt="No image available" />
                                            ) : 
                                                <div>No image currently available.</div>
                                        }
                                    </div>
                                </div>
                            </div>

                        </div>

                        <div className="relative overflow-hidden w-full h-full bg-[#445570] flex justify-center place-items-center z-10 shadow-[0_0_20px_rgba(0,0,0,0.45)]">
                            <div className="absolute inset-0 z-0">
                                <div className="w-full h-full bg-[#354258] flex flex-col justify-center place-items-start shadow-[0_0_20px_rgba(0,0,0,0.45)]">
                                    <code className="text-xs bg-black/40 p-1">{projects[prevProject].name}/description.txt</code>
                                    <div className="flex flex-col w-full justify-between h-full p-4">
                                        <div>{projects[prevProject].description}</div>
                                        <div>Check out this project <a href={projects[prevProject].link} target="_blank" className="underline font-semibold hover:text-black hover:bg-white">here</a>.</div>
                                    </div>
                                </div>
                            </div>

                            <div key={selectedProject} className="-translate-x-full absolute inset-0 z-10 animate-slideIn" style={{ animationDelay: "200ms" }}>
                                <div className="w-full h-full bg-[#354258] flex flex-col justify-center place-items-start shadow-[0_0_20px_rgba(0,0,0,0.45)]">
                                    <code className="text-xs bg-black/40 p-1">{projects[selectedProject].name}/description.txt</code>
                                    <div className="flex flex-col w-full justify-between h-full p-4">    
                                        <div>{projects[selectedProject].description}</div>
                                        <div>Check out this project <a href={projects[selectedProject].link} target="_blank" className="underline font-semibold hover:text-black hover:bg-white">here</a>.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </GridItem></div>
                <div className="col-span-3 row-span-3"><GridItem animationDelay={3*animateCascadeDelay + animateDelayConstant}>
                    <a href="https://youtu.be/6wXTO0IXrRM" target="_blank" className="relative w-full h-full flex justify-center place-items-center pb-32 select-none">
                        <div className="text-nowrap text-lg z-10 absolute right-1/2 top-1/2 -translate-y-1/2 translate-x-1/2 font-bold pointer-events-none">Tango En Skai - Roland Dyens</div>
                        <img src="/guitar.gif" className="transition-opacity duration-200 opacity-70 hover:opacity-40 active:opacity-20" alt="guitar"/>
                    </a>
                </GridItem></div>
                <div className="col-span-3 row-span-7"><GridItem animationDelay={2*animateCascadeDelay + animateDelayConstant}>
                    <div className="p-4 text-pretty text-md">
                        <strong className="text-xl">About Me</strong> <br/><br/>
                        Hi! 👋 Welcome to my website. <br/><br/>
                        {`I'm Sohum, a high-school developer based in Ontario, Canada, who finds joy in building applications and user experiences. 
                        I mainly develop web applications, but I have also been learning about data structures and algorithms (mainly through 
                        solving problems), artificial intelligence, and reinforcement learning.`} <br/><br/>
                        {`I made this website so you can learn more about me, my interests, hobbies, and skills. On this site, you can find 
                        my tech stack, some hackathons I've attended, recent projects that I've made, more about my hobbies, and a little bit 
                        about who I am, personally. `}<br/><br/>
                        If you want a quick rundown:
                        <ul className="list-disc list-inside">
                            <li>🏋️ I love being physically active.</li>
                            <li>➗ I write a lot of math contests.</li>
                            <li>🎸 I have been playing guitar for over 8 years.</li>
                        </ul>
                        <br/>
                        <strong>Enjoy my website!</strong>
                    </div>
                </GridItem></div>
                <div className="col-span-4 row-span-4"><GridItem animationDelay={5*animateCascadeDelay + animateDelayConstant}>
                    <div className="w-full h-full flex justify-start gap-x-4 place-items-start">
                        <div className="w-[60%] h-full border-r-2 border-r-gray-400 p-4">
                            <div className="font-bold text-xl mb-6">Education</div>
                            <div className="font-semibold text-xl">John Fraser Secondary School</div>
                            <div className="text-gray-400 font-normal text-md">Advanced Placement Program - Grade 12</div>
                            <div className="border-t-2 border-t-gray-400 mt-4 pt-4">
                                <ul className="list-disc list-inside">
                                    <li>Waterloo CEMC Contests (Euclid, CCC)</li>
                                    <li>Tech Liaison in Student Activity Council</li>
                                    <li>VP of Computer Science Club</li>
                                    <li>String Bass on Jazz Band</li>
                                </ul>
                            </div>
                        </div>
                        <div className="pt-4">
                            <div className="font-bold">Employments</div>
                            <div>Lead Assistant Teacher</div>
                            <div className="opacity-80 text-sm">Spirit of Math Schools - 3+ yrs.</div>
                            <div className="">Code Sensei</div>
                            <div className="opacity-80 text-sm">Code Ninjas - 2 yrs.</div>

                            <div className="font-bold">Extracurriculars</div>
                            <ul className="list-disc list-inside">
                                <li><a className="underline hover:bg-white hover:text-black" href="https://www.tks.world/" target="_blank">The Knowledge Society</a></li>
                                <li><a className="underline hover:bg-white hover:text-black" href="https://www.shad.ca/">SHAD</a></li>
                            </ul>
                            <div className="font-bold">Courses Completed</div>
                            <ul className="list-disc list-inside">
                                <li className="">DSA</li>
                                <li className="">Machine Learning A-Z</li>
                                <li className="">Web Dev Course</li>
                                <li className="">Python, C++</li>
                            </ul>
                        </div>
                    </div>
                </GridItem></div>
                
                {/* HERO */}
                <div className="col-span-4 row-span-4"><GridItem animationDelay={animateDelayConstant}>
                    <div className="w-full h-full flex flex-col justify-evenly place-items-center">
                        <div className="text-center text-4xl flex flex-col gap-4">
                            <Title content="Sohum Padhye" />
                        </div>
                        <div className="text-2xl">Full Stack Developer</div>
                        {/* <div className="w-2/3 h-20">
                            <iframe data-testid="embed-iframe" style={{ borderRadius : "12px" }} src="https://open.spotify.com/embed/track/1EDJSktmcGoYEZxXAJXVTt?utm_source=generator&theme=0" width="100%" height="100%" frameBorder="0" allowFullScreen={false} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
                        </div> */}
                        <a className="transition-all duration-200 px-6 py-4 rounded-xl border-[#404040] hover:border-white border-2 bg-[#303030] hover:bg-[#404040] uppercase tracking-widest font-bold" href="/Sohum_Padhye_Resume.pdf" target="_blank">View my Resume</a>

                    </div>
                </GridItem></div>

                {/* SOCIALS */}
                <div className="col-span-1 row-span-4 transition-all duration-500"><GridItem animationDelay={animateCascadeDelay + animateDelayConstant}>
                    <div className="w-full h-full bg-[#344052] flex flex-col justify-evenly place-items-center">
                        {socials.map((data, i) => 
                            <a 
                                key={i} 
                                href={data.link}
                                target="_blank" 
                                className="text-3xl p-2 rounded-xl hover:bg-white transition duration-500"
                                onMouseEnter={(e) => e.currentTarget.style.color = data.color}
                                onMouseLeave={(e) => e.currentTarget.style.color = "white"}
                            >
                                {data.icon}
                            </a>
                        )}
                    </div>
                </GridItem></div>

                {/* STACK */}
                <div className="col-span-6 row-span-3"><GridItem animationDelay={6*animateCascadeDelay + animateDelayConstant}>
                    <div className="relative w-full h-full">
                        <div className="relative w-full h-full overflow-hidden flex flex-col justify-evenly">
                            <div 
                                className="pointer-events-none absolute top-0 left-0 w-full h-full z-10 
                                    bg-gradient-to-r from-[#445570] via-transparent to-[#445570]"
                            />

                            <Marquee speed="fast" pauseOnHover={true}>
                                {stack[0].map((data, i) =>
                                    <MarqueeItem 
                                        key={i} 
                                        imgPath={`/stack/languages/${data.name}.png`} 
                                        displayName={data.displayName} 
                                    />
                                )}
                            </Marquee>
                        
                            <Marquee speed="fast" direction="right" pauseOnHover={true}>
                                {stack[1].map((data, i) =>
                                    <MarqueeItem 
                                        key={i} 
                                        imgPath={`/stack/tools/${data.name}.png`} 
                                        displayName={data.displayName} 
                                    />
                                )}
                            </Marquee>
                        </div>
                    </div>
                </GridItem></div>
                <div className="col-span-6 row-span-3"><GridItem animationDelay={7*animateCascadeDelay + animateDelayConstant}>
                    <div className="w-full h-full grid grid-cols-3">
                        {hackathons.map((data, i) => 
                            <div key={i} className="m-0 p-0 w-full h-full">
                                <HackathonItem name={data.name} link={data.link} color={data.color} displayName={data.displayName} />
                            </div>
                        )}
                    </div>
                </GridItem></div>
            </div>
        </div>
    );
}