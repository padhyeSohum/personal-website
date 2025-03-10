interface NameProps {
    name: string,
}

export default function Name({name}: NameProps) {
    const nameArr = Array.from(name);

    return (
        <div className="shadow-[0_0_20px_rgba(200,200,200,0.7)">
            {nameArr.map((letter, i) => (
                <span key={i} className="text-5xl font-bold mx-2 select-none drop-shadow-[0_0_20px_rgba(200,200,200,0.7)] 
                hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.9)] transition-all duration-200 uppercase">{letter}</span>
            ))}
        </div>
    )
}