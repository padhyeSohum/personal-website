import type { Project } from "./types";

/**
 * Projects, in fan order (left to right). The first one is selected when the page loads.
 * Each project's image goes in public/images/projects/<id>/.
 */
export const projects: Project[] = [
    {
        id: "fraserpay",
        title: "FraserPay",
        description:
            "A school-wide digital commerce platform used during Student Activity Council (SAC) events. Developed an end-to-end approval system that made applying easier for 100+ Charity Week vendors, and a loyalty system for 1700+ students to earn and redeem points, increasing user engagement. Also created booth and product leaderboards to encourage competition and participation, fixed pricing display issues and inconsistencies, and addressed multiple security vulnerabilities.",
        techStack: ["Vite", "React", "TypeScript", "Firebase", "Git"],
        link: "https://github.com/padhyeSohum/fraserpay-sac",
    },
    {
        id: "navi",
        title: "NAVI",
        description:
            "Enables users with motor disabilities to navigate the internet hands-free. Speech is processed with the Gemini API into JSON commands, which become PyAutoGUI actions to click, type and navigate, while OpenCV facial recognition maps your face's position in the camera frame to mouse movements. Multithreading runs speech processing and the camera at the same time. Built with a team under strict time constraints.",
        techStack: ["Python", "JSON", "Gemini API", "OpenCV", "PyAutoGUI", "Threading", "Git"],
        link: "https://github.com/padhyeSohum/navi",
    },
    {
        id: "mario-rl-agent",
        title: "Mario RL Agent",
        description:
            "A Double Deep Q Network (DDQN) reinforcement learning agent that learns to play Super Mario Bros. Built in PyTorch with separate online and target networks to stabilize training, and a convolutional neural network that estimates action values directly from 84x84 game frames. Gym wrappers (grayscale conversion, resizing, frame stacking) shrink the inputs, an experience replay buffer and epsilon-greedy policy balance exploration and exploitation, and a metrics logger tracks reward, episode length, loss and Q-values and plots them to monitor learning.",
        techStack: ["Python", "PyTorch", "OpenAI Gym", "NumPy", "Matplotlib", "Git"],
        link: "https://github.com/padhyeSohum/SuperMarioBrosRL",
        imagePosition: "bottom",
    },
];
