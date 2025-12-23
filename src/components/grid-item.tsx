import { ReactNode } from "react"

interface GridItemProps {
    children: ReactNode,
    animationDelay: number,
}

export default function GridItem({ children, animationDelay }: GridItemProps) {
    const componentAnimationDelay = 2000;
    return (
            <div 
                className="w-full opacity-0 h-full rounded-lg transition-all duration-500 border-2 border-[#445570] hover:border-[#174A9C] animate-fadeIn overflow-hidden"
                style={{ animationDelay: `${animationDelay}ms` }}
            >
                <div 
                    className="w-full h-full p-0 m-0 animate-componentFadeIn opacity-0"
                    style={{
                        animationDelay: `${animationDelay + componentAnimationDelay}ms`
                    }}
                >
                    {children}
                </div>
            </div>
    )
}