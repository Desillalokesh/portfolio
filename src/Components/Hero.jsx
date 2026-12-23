import { lazy } from "react";
import profile from "../assets/personal/profile-hero.webp";
import { PROFILE } from "../data/profile";
import { motion, useReducedMotion } from "framer-motion";
import RotatingTitles from "./RotatingTitles";
import Lazy3D from "./three/Lazy3D";

const HeroScene = lazy(() => import("./three/HeroScene"));

// The 2D photo card: shown on phones and low-power devices, and while the 3D scene loads.
const PhotoCard = () => (
    <div className="relative group h-full w-full">
        {/* Subtle hover glow */}
        <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-blue-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Image container */}
        <div className="relative h-full bg-slate-900/80 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-4 shadow-xl">
            {/* Corner accents */}
            <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-cyan-400/70"></div>
            <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-cyan-400/70"></div>
            <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-cyan-400/70"></div>
            <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-cyan-400/70"></div>

            <img
                src={profile}
                alt={`${PROFILE.name}, ${PROFILE.title}`}
                className="rounded-xl h-full w-full object-cover"
                width="400"
                height="400"
                fetchpriority="high"
                decoding="async"
            />
        </div>
    </div>
);

const container = (delay) => ({
    hidden: { x: -100, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.6, delay: delay },
    },
});

// Shared button styles from index.css.
const ACTION_STYLES = {
    primary: "btn-primary",
    secondary: "btn-secondary",
};

const Hero = () => {
    const actions = PROFILE.actions.filter((action) => action.href);
    const reduceMotion = useReducedMotion();

    return (
        <section id="home" className="relative pb-8 lg:pb-16">
            <div className="flex flex-wrap lg:flex-row-reverse items-center">

                {/* Profile Image Section */}
                <div className="w-full lg:w-1/2">
                    <div className="flex justify-center lg:p-8">
                        <motion.div
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="relative w-full max-w-md aspect-square"
                        >
                            {/* 3D holographic photo card on capable devices */}
                            <Lazy3D scene={HeroScene} fallback={<PhotoCard />} className="relative h-full w-full" />

                            {/* Status indicator */}
                            {PROFILE.status && (
                                <div className="absolute top-5 right-5 z-10 flex items-center gap-2 bg-slate-900/90 px-3 py-1.5 rounded-full border border-green-400/40 backdrop-blur-sm">
                                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                    <span className="text-xs font-mono uppercase text-green-400">{PROFILE.status}</span>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </div>

                {/* Content Section */}
                <div className="w-full lg:w-1/2">
                    <div className="relative flex flex-col items-center lg:items-start mt-10 lg:mt-0 lg:pl-16 lg:pr-8">
                        {/* Accent line beside the introduction */}
                        <div aria-hidden="true" className="absolute left-5 top-5 bottom-5 hidden flex-col items-center lg:flex">
                            <span className="h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.9)]" />
                            <span className="mt-1 w-1 flex-1 rounded-full bg-gradient-to-b from-cyan-400 via-purple-500/60 to-transparent" />
                        </div>


                        {/* Name */}
                        <motion.h1
                            variants={container(0)}
                            initial="hidden"
                            animate="visible"
                            className="text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight mb-4 text-center lg:text-left"
                        >
                            <span className="text-white">
                                {PROFILE.name}
                            </span>
                        </motion.h1>

                        {/* Role */}
                        <motion.div
                            variants={container(0.2)}
                            initial="hidden"
                            animate="visible"
                            className="mb-5"
                        >
                            <div className="inline-block bg-slate-900/60 backdrop-blur-sm border border-purple-500/30 rounded-lg px-6 py-3 text-center lg:text-left">
                                <p className="text-lg lg:text-xl font-semibold text-white">
                                    {PROFILE.title}
                                </p>
                                <p className="text-sm text-white/60 mt-0.5">
                                    @ <span className="text-white/90">{PROFILE.company}</span>
                                </p>
                            </div>
                        </motion.div>

                        {/* Rotating titles */}
                        <motion.div
                            variants={container(0.3)}
                            initial="hidden"
                            animate="visible"
                            className="mb-5 w-full max-w-xl"
                        >
                            <RotatingTitles titles={PROFILE.rotatingTitles} />
                        </motion.div>

                        {/* Tagline */}
                        <motion.p
                            variants={container(0.35)}
                            initial="hidden"
                            animate="visible"
                            className="mb-6 w-full max-w-xl text-xl font-medium leading-snug text-white/90 text-center lg:text-left"
                        >
                            {PROFILE.tagline}
                        </motion.p>

                        {/* Description */}
                        <motion.div
                            variants={container(0.4)}
                            initial="hidden"
                            animate="visible"
                            className="w-full max-w-xl"
                        >
                            <div className="relative bg-slate-900/40 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6">
                                <p className="text-lg leading-relaxed text-white/85">
                                    {PROFILE.intro}
                                </p>

                                {/* Stats */}
                                <div className="mt-8 pt-6 border-t border-white/10">
                                    <dl className="grid grid-cols-3 gap-4 text-center font-mono text-sm">
                                        {PROFILE.stats.map((stat) => (
                                            <div key={stat.label} className="flex flex-col-reverse justify-end">
                                                <dt className="text-white/70 text-xs mt-1">{stat.label}</dt>
                                                <dd className="text-lg font-semibold text-cyan-300">
                                                    {stat.value}
                                                </dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>

                                {/* Minimal corner accents */}
                                <div className="absolute top-2 left-2 w-3 h-3 border-l border-t border-cyan-400/40"></div>
                                <div className="absolute top-2 right-2 w-3 h-3 border-r border-t border-cyan-400/40"></div>
                                <div className="absolute bottom-2 left-2 w-3 h-3 border-l border-b border-cyan-400/40"></div>
                                <div className="absolute bottom-2 right-2 w-3 h-3 border-r border-b border-cyan-400/40"></div>
                            </div>
                        </motion.div>

                        {/* Actions */}
                        <motion.div
                            variants={container(0.5)}
                            initial="hidden"
                            animate="visible"
                            className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4"
                        >
                            {actions.map((action) => {
                                const Icon = action.icon;
                                return (
                                    <a
                                        key={action.label}
                                        href={action.href}
                                        download={action.download || undefined}
                                        className={ACTION_STYLES[action.variant]}
                                    >
                                        <Icon aria-hidden="true" className="h-4 w-4" />
                                        {action.label}
                                    </a>
                                );
                            })}
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <a
                href="#about"
                aria-label="Scroll to About"
                className="mx-auto mt-12 hidden h-14 w-8 items-start justify-center rounded-3xl border-2 border-neutral-500/70 p-2 transition-colors duration-300 hover:border-cyan-400 sm:flex"
            >
                <motion.span
                    className="h-3 w-3 rounded-full bg-cyan-400"
                    animate={reduceMotion ? undefined : { y: [0, 22, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
            </a>
        </section>
    );
};

export default Hero;
