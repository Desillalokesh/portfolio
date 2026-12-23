import { motion } from "framer-motion";
import { TbBriefcase, TbSchool } from "react-icons/tb";
import { EXPERIENCE } from "../data/experience";
import { formatDuration, formatYearMonth, monthsBetween } from "../utils/duration";

const Dates = ({ item }) => (
    <>
        <p>
            <time dateTime={item.start}>{formatYearMonth(item.start)}</time>
            {" – "}
            {item.end ? <time dateTime={item.end}>{formatYearMonth(item.end)}</time> : "Present"}
        </p>
        <p className="font-mono text-xs mt-1">{formatDuration(monthsBetween(item.start, item.end))}</p>
    </>
);

const Experience = () => {
    return (
        <section id="experience" className="border-b border-white/10 pb-20">
            <p className="mt-16 eyebrow">
                What I have done so far
            </p>
            <motion.h2
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="section-title mb-16"
            >
                <span className="text-white">
                    Professional Experience
                </span>
            </motion.h2>

            <div className="max-w-5xl mx-auto sm:px-4">
                <div className="relative">
                    {/* Timeline line: on the left on small screens, centred on large ones */}
                    <div className="absolute top-0 bottom-0 left-[22px] w-px bg-gradient-to-b from-cyan-400/70 via-purple-500/50 to-transparent lg:left-1/2 lg:-translate-x-1/2" />

                    <ol className="space-y-12">
                        {EXPERIENCE.map((item, index) => {
                            const isCurrent = item.end === null;
                            const onRight = index % 2 === 1;
                            const Icon = item.role.toLowerCase().includes("intern") ? TbSchool : TbBriefcase;
                            return (
                                <motion.li
                                    key={`${item.role}-${item.start}`}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    initial={{ opacity: 0, x: onRight ? 40 : -40 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    className="relative pl-16 lg:grid lg:grid-cols-[1fr_5rem_1fr] lg:items-center lg:pl-0"
                                >
                                    {/* Dates sit opposite the card on large screens */}
                                    <div
                                        className={`hidden text-sm text-white/60 lg:row-start-1 lg:block ${
                                            onRight ? "lg:col-start-1 lg:text-right" : "lg:col-start-3"
                                        }`}
                                    >
                                        <Dates item={item} />
                                    </div>

                                    {/* Timeline node */}
                                    <div
                                        className={`absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full border-2 bg-slate-950 lg:static lg:col-start-2 lg:row-start-1 lg:justify-self-center ${
                                            isCurrent
                                                ? "border-cyan-400 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.55)]"
                                                : "border-purple-500 text-purple-300"
                                        }`}
                                    >
                                        <Icon aria-hidden="true" className="h-5 w-5" />
                                    </div>

                                    {/* Content Card */}
                                    <div className={`relative lg:row-start-1 ${onRight ? "lg:col-start-3" : "lg:col-start-1"}`}>
                                        {/* Pointer towards the timeline */}
                                        <span
                                            aria-hidden="true"
                                            className={`absolute top-1/2 hidden h-3 w-3 -translate-y-1/2 rotate-45 border-white/10 bg-slate-900 lg:block ${
                                                onRight ? "-left-1.5 border-b border-l" : "-right-1.5 border-r border-t"
                                            }`}
                                        />
                                        <div className="rounded-xl border border-white/10 bg-slate-900/70 p-5 sm:p-6 backdrop-blur-sm transition-colors duration-300 hover:border-purple-500/50">
                                            <h3 className="flex flex-wrap items-center gap-2 text-xl font-semibold text-white">
                                                {item.role}
                                                {isCurrent && (
                                                    <span className="px-2 py-0.5 rounded-full border border-green-400/40 font-mono text-[11px] font-normal text-green-400">
                                                        Current
                                                    </span>
                                                )}
                                            </h3>
                                            <p className="text-purple-400 text-sm mt-1">{item.company}</p>
                                            {item.note && <p className="text-white/60 text-sm italic mt-1">{item.note}</p>}
                                            <div className="mt-2 text-sm text-white/60 lg:hidden">
                                                <Dates item={item} />
                                            </div>

                                            <ul className="mt-4 grid gap-y-2 text-base text-white/85">
                                                {item.responsibilities.map((responsibility) => (
                                                    <li key={responsibility} className="flex gap-2.5">
                                                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70" />
                                                        {responsibility}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </motion.li>
                            );
                        })}
                    </ol>
                </div>
            </div>
        </section>
    );
};

export default Experience;
