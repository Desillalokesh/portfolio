import { motion } from "framer-motion";
import { CAPABILITIES } from "../data/capabilities";
import Tilt from "./Tilt";

const Capabilities = () => {
    return (
        <section id="capabilities" className="border-b border-white/10 pb-24">
            <p className="mt-20 eyebrow">
                What I do
            </p>
            <motion.h2
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="section-title mb-4"
            >
                <span className="text-white">
                    Engineering Capabilities
                </span>
            </motion.h2>
            <p className="section-subtitle mb-14">
                What I build and the problems I help solve.
            </p>

            <div className="max-w-6xl mx-auto grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {CAPABILITIES.map((capability, index) => {
                    const Icon = capability.icon;
                    return (
                        <Tilt key={capability.title} className="h-full">
                            <motion.article
                                whileInView={{ opacity: 1, y: 0 }}
                                initial={{ opacity: 0, y: 24 }}
                                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                                viewport={{ once: true, amount: 0.2 }}
                                className="h-full rounded-xl border border-cyan-500/20 bg-slate-900/60 backdrop-blur-sm p-6 transition-colors duration-300 hover:border-cyan-400/50 hover:shadow-[0_0_40px_-12px_rgba(34,211,238,0.45)]"
                            >
                                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                                    <Icon aria-hidden="true" className="h-6 w-6" />
                                </div>
                                <h3 className="mb-2 text-xl font-semibold text-white">{capability.title}</h3>
                                <p className="text-base leading-relaxed text-white/70">{capability.description}</p>
                            </motion.article>
                        </Tilt>
                    );
                })}
            </div>
        </section>
    );
};

export default Capabilities;
