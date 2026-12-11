import { cardSurface } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { FormattedText } from "@/components/ui/formatted-text";
import { Section } from "@/components/ui/section";
import type { Job, StackItem } from "@/content/types";
import { cn } from "@/lib/cn";
import { isJob, jobAnchor } from "@/lib/usage";

import styles from "./experience.module.css";
import { ToolChip } from "./tool-chip";

/**
 * Every job at once, as a timeline: a line with a grey dot per job, and a
 * card per job with the tools it used and a short description. On wide screens each job's dates sit
 * to the left of the line; on narrow ones, above the card. Each card's tools come from the
 * stack's `usedIn` lists and link to the stack.
 *
 * Wide layout, per job:   dates | line and dot | card
 * Narrow layout, per job: line and dot | dates, then the card below them
 */
export function Experience({ jobs, tools }: { jobs: Job[]; tools: StackItem[] }) {
    return (
        <Section id="experience">
            <Container>
                {/* One shared grid on wide screens, so the dates column is as wide as the longest dates. */}
                <ol className="max-w-5xl md:grid md:grid-cols-[auto_0.75rem_minmax(0,1fr)] md:gap-x-6">
                    {jobs.map((job, i) => {
                        const first = i === 0;
                        const last = i === jobs.length - 1;
                        const current = /present/i.test(job.dateRange);
                        const jobTools = tools.filter((tool) => tool.usedIn.some((name) => isJob(name, job))).map((tool) => tool.name);

                        return (
                            <li
                                key={`${job.title}-${job.company}`}
                                className={cn(
                                    "grid grid-cols-[0.75rem_minmax(0,1fr)] gap-x-4 sm:gap-x-6 md:col-span-3 md:grid-cols-subgrid",
                                    !last && "pb-6 sm:pb-8",
                                )}
                            >
                                <p
                                    className={cn(
                                        styles.reveal,
                                        "col-start-2 row-start-1 pb-2 text-sm md:col-start-1 md:whitespace-nowrap md:pb-0 md:pt-[1.875rem] md:text-right",
                                        current ? "text-fg/85" : "text-fg/60",
                                    )}
                                >
                                    {job.dateRange}
                                </p>

                                {/* The rail: the line in from the job above, this job's dot, and the line on to the next. */}
                                <div aria-hidden="true" className="col-start-1 row-span-2 row-start-1 flex flex-col items-center md:col-start-2 md:row-span-1">
                                    <span className={cn("h-1 w-px md:h-[2.125rem]", !first && "bg-white/15")} />
                                    <span className={styles.dot} />
                                    {!last && <span className="w-px flex-1 bg-white/15" />}
                                </div>

                                <article
                                    id={jobAnchor(i)}
                                    className={cn(cardSurface, styles.reveal, styles.card, "col-start-2 row-start-2 scroll-mt-24 p-5 sm:p-6 md:col-start-3 md:row-start-1")}
                                >
                                    <h3 className="text-xl font-semibold sm:text-2xl">{job.title}</h3>
                                    <p className="mt-1 text-fg/70">{job.company}</p>

                                    {jobTools.length > 0 && (
                                        <ul aria-label="Tools used" className="mt-3 flex flex-wrap gap-2">
                                            {jobTools.map((name) => (
                                                <li key={name}>
                                                    <ToolChip name={name} />
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    <p className="mt-4 text-pretty leading-relaxed text-fg/80">
                                        <FormattedText text={job.description} />
                                    </p>
                                </article>
                            </li>
                        );
                    })}
                </ol>
            </Container>
        </Section>
    );
}
