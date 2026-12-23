import { motion } from "framer-motion";
import { LEARNING } from "../data/learning";
import { trackPointer } from "../utils/spotlight";

// Sits at the end of the technology grid, styled apart so learning interests never read as hands-on skills.
const LearningCard = () => {
    return (
        <motion.article
            id="learning"
            onMouseMove={trackPointer}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            viewport={{ once: true, amount: 0.2 }}
            className="spotlight spotlight-purple relative isolate overflow-hidden rounded-2xl border border-dashed border-purple-400/50 bg-purple-500/[0.04] p-5 backdrop-blur-sm sm:col-span-2 lg:col-span-1"
        >
            <header className="relative z-10 mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-purple-400 motion-safe:animate-pulse" />
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-purple-300">
                        Currently Learning
                    </h3>
                </div>
                <span className="shrink-0 rounded-full border border-purple-400/40 px-2 py-0.5 font-mono text-[11px] text-purple-300">
                    In progress
                </span>
            </header>

            <ul className="relative z-10 space-y-2">
                {LEARNING.map((item) => {
                    const Icon = item.icon;
                    return (
                        <li key={item.title} className="flex items-center gap-3 text-sm text-white/90">
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-purple-500/10 ring-1 ring-purple-400/30">
                                <Icon aria-hidden="true" className="h-4 w-4 text-purple-300" />
                            </span>
                            {item.title}
                        </li>
                    );
                })}
            </ul>
        </motion.article>
    );
};

export default LearningCard;
