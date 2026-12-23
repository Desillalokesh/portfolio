import { lazy } from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "../data/skills";
import { CAN_RENDER_3D } from "../utils/device";
import { trackPointer } from "../utils/spotlight";
import LearningCard from "./Learning";
import Lazy3D from "./three/Lazy3D";

const TechBallsScene = lazy(() => import("./three/TechBallsScene"));

const ALL_SKILLS = SKILL_CATEGORIES.flatMap((category) => category.skills);
const HALF = Math.ceil(ALL_SKILLS.length / 2);
const MARQUEE_ROWS = [ALL_SKILLS.slice(0, HALF), ALL_SKILLS.slice(HALF)];

const MarqueeRow = ({ skills, reverse = false }) => (
    <div className="marquee flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className={`marquee-track flex w-max shrink-0 ${reverse ? "marquee-reverse" : ""}`}>
            {[...skills, ...skills].map((skill, index) => {
                const Icon = skill.icon;
                return (
                    <li
                        key={`${skill.name}-${index}`}
                        className="mr-3 inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-base text-white/90 backdrop-blur-sm"
                    >
                        <Icon className="h-5 w-5 shrink-0" style={{ color: skill.color }} />
                        {skill.name}
                    </li>
                );
            })}
        </ul>
    </div>
);

const Techno = () => {
    return (
        <section id="technologies" className="relative border-b border-cyan-500/30 pb-24">
            {/* Soft glow behind the grid */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-64 -z-10 h-[640px] bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.08),transparent_65%)]"
            />

            <p className="mt-20 eyebrow">
                What I build with
            </p>
            <motion.h2
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="section-title mb-4"
            >
                <span className="text-white">
                    Technology Stack
                </span>
            </motion.h2>
            <p className="section-subtitle mb-12">
                Technologies I’ve worked with hands-on, grouped by where they fit.
            </p>

            {/* Decorative overview: 3D balls on capable devices, the logo marquee elsewhere.
                The grid below lists the same technologies for assistive tech. */}
            <div aria-hidden="true" className="mx-auto mb-14 max-w-6xl">
                <Lazy3D
                    scene={TechBallsScene}
                    className={CAN_RENDER_3D ? "relative flex h-[300px] flex-col justify-center" : ""}
                    fallback={
                        <div className="space-y-3">
                            <MarqueeRow skills={MARQUEE_ROWS[0]} />
                            <MarqueeRow skills={MARQUEE_ROWS[1]} reverse />
                        </div>
                    }
                />
            </div>

            <div className="max-w-6xl mx-auto grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {SKILL_CATEGORIES.map((category, index) => (
                    <motion.article
                        key={category.title}
                        onMouseMove={trackPointer}
                        whileInView={{ opacity: 1, y: 0 }}
                        initial={{ opacity: 0, y: 24 }}
                        transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="spotlight relative isolate overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-sm"
                    >
                        <header className="relative z-10 mb-4 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-xs text-cyan-400/60">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-cyan-300">
                                    {category.title}
                                </h3>
                            </div>
                            <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 font-mono text-[11px] text-white/60">
                                {category.skills.length}
                            </span>
                        </header>

                        <ul className="relative z-10 grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-2">
                            {category.skills.map((skill) => {
                                const Icon = skill.icon;
                                return (
                                    <li
                                        key={skill.name}
                                        style={{ "--brand": skill.color }}
                                        className="tech-tile relative flex flex-col items-center gap-2 rounded-xl border bg-slate-800/40 px-2 py-3 text-center transition duration-300 hover:-translate-y-0.5 hover:bg-slate-800/70"
                                    >
                                        <span className="tech-icon grid h-11 w-11 place-items-center rounded-lg transition duration-300">
                                            <Icon aria-hidden="true" className="h-6 w-6" style={{ color: skill.color }} />
                                        </span>
                                        <span className="text-sm leading-tight text-white/90">{skill.name}</span>
                                        {skill.status === "learning" && (
                                            <span className="absolute right-1.5 top-1.5 rounded bg-purple-500/20 px-1 font-mono text-[9px] uppercase tracking-wide text-purple-300">
                                                Learning
                                            </span>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </motion.article>
                ))}

                <LearningCard />
            </div>
        </section>
    );
};

export default Techno;
