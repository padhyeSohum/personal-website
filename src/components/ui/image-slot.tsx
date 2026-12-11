import Image from "next/image";
import { FiImage } from "react-icons/fi";

import { cn } from "@/lib/cn";

interface ImageSlotProps {
    /** Image URL from src/lib/public-files.ts, or null if the folder is still empty. */
    src: string | null;
    alt: string;
    /** The public/ folder this image comes from, shown in the placeholder. */
    folder: string;
    /** Size and shape of the slot (e.g. "aspect-square w-64 rounded-3xl"). The image covers it. */
    className?: string;
    /** Rendered width hint for next/image, e.g. "(min-width: 1024px) 400px, 80vw". */
    sizes: string;
    priority?: boolean;
    /** Hide the folder path in the placeholder (for very small slots). */
    compact?: boolean;
    /** Which part of the image to keep when it's cropped (CSS object-position). Default: the middle. */
    position?: string;
}

/** An image that fills its box, or a dashed placeholder saying where to put the file. */
export function ImageSlot({ src, alt, folder, className, sizes, priority, compact, position }: ImageSlotProps) {
    if (!src) {
        return (
            <div
                role="img"
                aria-label={`${alt || "Image"} (placeholder)`}
                title={`Add an image to public/${folder}/`}
                className={cn(
                    "flex flex-col items-center justify-center gap-2 overflow-hidden border-2 border-dashed border-white/15 bg-white/[0.03] p-3 text-center text-fg/40",
                    className,
                )}
            >
                <FiImage className="size-6 shrink-0" aria-hidden="true" />
                {!compact && <span className="break-all font-mono text-xs">public/{folder}/</span>}
            </div>
        );
    }

    return (
        <div className={cn("relative overflow-hidden", className)}>
            <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: position }} />
        </div>
    );
}
