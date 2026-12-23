import { useEffect, useRef } from "react";
import { TbX } from "react-icons/tb";
import PlatformBadges from "./PlatformBadges";

const Section = ({ title, children }) => (
    <section className="border-t border-slate-800 pt-8">
        <h3 className="mb-4 font-mono text-sm font-semibold uppercase tracking-wider text-cyan-300">{title}</h3>
        {children}
    </section>
);

// Long bullets stay in one column so they remain readable.
const BulletList = ({ items, columns = false }) => (
    <ul className={`grid gap-x-8 gap-y-2 text-base text-white/85 ${columns && items.every((item) => item.length <= 90) ? "sm:grid-cols-2" : ""}`}>
        {items.map((item) => (
            <li key={item} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70" />
                {item}
            </li>
        ))}
    </ul>
);

const CaseStudy = ({ project, onClose }) => {
    const dialogRef = useRef(null);
    const study = project.caseStudy;

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog.open) dialog.showModal();
        const { overflow } = document.body.style;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = overflow;
        };
    }, []);

    const close = () => dialogRef.current.close();

    // The content fills the dialog, so a click on the dialog element itself is a click on the backdrop.
    const handleClick = (event) => {
        if (event.target === dialogRef.current) close();
    };

    return (
        <dialog
            ref={dialogRef}
            onClose={onClose}
            onClick={handleClick}
            aria-labelledby="case-study-title"
            className="m-auto w-[min(64rem,calc(100%-1.5rem))] max-w-none max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-cyan-500/30 bg-slate-950 p-0 text-left text-white/90 shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
        >
            <div>
                <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-800 bg-slate-950/95 px-6 py-5 backdrop-blur sm:px-10">
                    <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                            {project.label && (
                                <span className="rounded-full border border-purple-500/40 bg-purple-500/10 px-2.5 py-0.5 text-xs text-purple-300">
                                    {project.label}
                                </span>
                            )}
                            <PlatformBadges platforms={project.platforms} />
                        </div>
                        <h2
                            id="case-study-title"
                            className="text-2xl sm:text-3xl font-bold text-white"
                        >
                            {project.title}
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={close}
                        aria-label="Close case study"
                        className="shrink-0 rounded-lg border border-slate-700 p-2 text-white/60 transition-colors duration-300 hover:border-cyan-400/60 hover:text-cyan-300"
                    >
                        <TbX aria-hidden="true" className="h-5 w-5" />
                    </button>
                </header>

                <div className="space-y-8 px-6 py-8 sm:px-10">
                    <p className="text-lg leading-relaxed text-white/85">{project.description}</p>

                    <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {study.meta.map((item) => (
                            <div key={item.label} className="rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3">
                                <dt className="font-mono text-xs uppercase tracking-wider text-white/60">{item.label}</dt>
                                <dd className="mt-1 text-white">{item.value}</dd>
                            </div>
                        ))}
                    </dl>

                    <Section title="Overview">
                        <div className="space-y-4">
                            {study.overview.map((paragraph) => (
                                <p key={paragraph} className="text-lg leading-relaxed text-white/85">{paragraph}</p>
                            ))}
                        </div>
                    </Section>

                    <Section title="Business Problem">
                        <BulletList items={study.problem} />
                    </Section>

                    <Section title="Solution">
                        <p className="text-lg leading-relaxed text-white/85">{study.solution}</p>
                        {study.solutionPoints && (
                            <div className="mt-4">
                                <BulletList items={study.solutionPoints} columns />
                            </div>
                        )}
                    </Section>

                    <Section title="My Responsibilities">
                        <BulletList items={study.responsibilities} columns />
                    </Section>

                    <Section title="Core Modules">
                        <div className="grid gap-4 sm:grid-cols-2">
                            {study.modules.map((module) => (
                                <div key={module.title} className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
                                    <h4 className="mb-3 text-lg font-semibold text-white">{module.title}</h4>
                                    <BulletList items={module.items} />
                                </div>
                            ))}
                        </div>
                    </Section>

                    <Section title="System Architecture">
                        <BulletList items={study.architecture} columns />
                    </Section>

                    <Section title="Technical Challenges">
                        <div className="grid gap-4 sm:grid-cols-2">
                            {study.challenges.map((challenge) => (
                                <div key={challenge.title} className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
                                    <h4 className="mb-2 text-lg font-semibold text-white">{challenge.title}</h4>
                                    <p className="text-base leading-relaxed text-white/70">{challenge.description}</p>
                                </div>
                            ))}
                        </div>
                    </Section>

                    <Section title="Technology Stack">
                        <div className="space-y-4">
                            {study.techStack.map((group) => (
                                <div key={group.title}>
                                    <h4 className="mb-2 text-sm text-white/60">{group.title}</h4>
                                    <ul className="flex flex-wrap gap-2">
                                        {group.items.map((item) => (
                                            <li
                                                key={item}
                                                className="chip"
                                            >
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </Section>

                    {study.mobile && (
                        <Section title="Mobile Application">
                            <BulletList items={study.mobile} columns />
                        </Section>
                    )}

                    {study.scalability && (
                        <Section title="Scalability Vision">
                            <BulletList items={study.scalability.points} columns />
                            {study.scalability.note && (
                                <p className="mt-4 rounded-lg border border-amber-400/30 bg-amber-400/5 px-4 py-3 text-sm text-amber-200">
                                    {study.scalability.note}
                                </p>
                            )}
                        </Section>
                    )}

                    {study.roadmap && (
                        <Section title="Future Roadmap">
                            <p className="mb-3 text-sm text-white/60">Planned, not yet built.</p>
                            <BulletList items={study.roadmap} columns />
                        </Section>
                    )}

                    <Section title="Status">
                        <p className="text-lg leading-relaxed text-white/85">{study.status}</p>
                    </Section>
                </div>
            </div>
        </dialog>
    );
};

export default CaseStudy;
