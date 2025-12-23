import Image from "next/image";

import { useState } from "react";

interface MarqueeItemProps {
    imgPath: string,
    displayName: string,
}

export default function MarqueeItem({ imgPath, displayName }: MarqueeItemProps) {

    const [showText, setShowText] = useState(false);

    return (
        <div className="rounded-xl p-2 bg-white relative overflow-visible" onMouseEnter={() => setShowText(true)} onMouseLeave={() => setShowText(false)}>
            <Image height={90} width={90} src={imgPath} alt={displayName}/>
            {showText && <div className="z-20 absolute -top-4 left-1/2 -translate-x-1/2 rounded-xl bg-[#445570] border-2 border-[#174A9C] w-max p-2">{displayName}</div>}
        </div>
    )
}