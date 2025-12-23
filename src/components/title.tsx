interface NameProps {
    content: string,
}

export default function Title({content}: NameProps) {
    const contentArr = Array.from(content);

    return (
        <div className="shadow-[0_0_20px_rgba(200,200,200,0.7)">
            {contentArr.map((letter, i) => (
                <span key={i} className={`font-bold mx-2 select-none drop-shadow-[0_0_20px_rgba(200,200,200,0.7)] hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.9)] transition-all duration-1000 delay-200 hover:duration-200 hover:delay-0 uppercase`}>{letter}</span>
            ))}
        </div>
    )
}