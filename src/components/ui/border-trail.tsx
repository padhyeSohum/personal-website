import { cn } from "@/lib/cn";

import styles from "./border-trail.module.css";

/**
 * A short yellow trail that slowly travels around the border of its parent. The parent needs
 * `relative` and the same rounded corners as the thing it outlines (the trail inherits them).
 * Lap time and thickness are set in border-trail.module.css.
 */
export function BorderTrail({ className }: { className?: string }) {
    return (
        <span aria-hidden="true" className={cn(styles.trail, className)}>
            <span className={styles.ring} />
        </span>
    );
}
