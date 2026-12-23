import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { PROJECTS } from "../data/projects";
import { motion } from "framer-motion";
import { TbArrowUpRight } from "react-icons/tb";
import PlatformBadges from "./PlatformBadges";
import Tilt from "./Tilt";

// Only downloaded when a case study is opened.
const CaseStudy = lazy(() => import("./CaseStudy"));

const CASE_STUDY_HASH = "#case-study/";

const slugFromHash = () =>
  window.location.hash.startsWith(CASE_STUDY_HASH)
    ? decodeURIComponent(window.location.hash.slice(CASE_STUDY_HASH.length))
    : null;

const Projects = () => {
  // The open case study lives in the URL hash, so it can be linked to and closed with Back.
  const [openSlug, setOpenSlug] = useState(slugFromHash);
  const openedHere = useRef(false);

  useEffect(() => {
    const syncWithHash = () => setOpenSlug(slugFromHash());
    window.addEventListener("hashchange", syncWithHash);
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, []);

  const handleCaseStudyClosed = () => {
    if (!slugFromHash()) return; // Already left through the browser's Back button.
    if (openedHere.current) {
      openedHere.current = false;
      window.history.back();
    } else {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      setOpenSlug(null);
    }
  };

  const openProject = PROJECTS.find((project) => project.caseStudy?.slug === openSlug);

  return (
    <div id="projects" className='border-b border-white/10 pb-24 relative'>
      {/* Section Title */}
      <p className="mt-20 eyebrow">
        My work
      </p>
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className='section-title mb-20'>
        <span className="text-white">
          Projects
        </span>
      </motion.h2>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto space-y-16">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={index}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-wrap lg:flex-nowrap gap-8 items-center"
          >
            {/* Project Image */}
            <div className="w-full lg:w-1/3">
              <Tilt className="relative group" max={10}>
                {/* Subtle hover glow */}
                <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-blue-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Image container */}
                <div className="relative bg-slate-900/80 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-4 shadow-xl overflow-hidden">
                  {/* Corner accents */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-cyan-400/70 z-10"></div>
                  <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-cyan-400/70 z-10"></div>
                  <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-cyan-400/70 z-10"></div>
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-cyan-400/70 z-10"></div>

                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt ?? `${project.title} - ${project.description.substring(0, 100)}...`}
                      className="rounded-xl w-full h-auto transition-transform duration-300 group-hover:scale-105"
                      width="400"
                      height="300"
                      loading="lazy"
                    />
                  ) : (
                    // Title tile until a screenshot is added to the project data.
                    <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-purple-500/15 px-6 text-center">
                      <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
                        {project.shortName ?? project.title}
                      </span>
                    </div>
                  )}
                </div>
              </Tilt>
            </div>

            {/* Project Content */}
            <div className="w-full lg:w-2/3">
              <div className="relative bg-slate-900/60 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-8 shadow-xl">
                {/* Label & Platforms */}
                {(project.label || project.platforms) && (
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    {project.label && (
                      <span className="rounded-full border border-purple-500/40 bg-purple-500/10 px-2.5 py-0.5 text-xs text-purple-300">
                        {project.label}
                      </span>
                    )}
                    <PlatformBadges platforms={project.platforms} />
                  </div>
                )}

                {/* Project Title */}
                <h3 className="text-3xl font-bold mb-4 text-white">
                  {project.title}
                </h3>

                {/* Project Description */}
                <p className='text-lg leading-relaxed text-white/85 mb-6'>
                  {project.description}
                </p>

                {/* Highlights */}
                {project.highlights && (
                  <ul className="mb-6 grid gap-x-6 gap-y-2 sm:grid-cols-2 text-base text-white/85">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="chip"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                {(project.link || project.caseStudy) && (
                  <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
                    {project.caseStudy && (
                      <a
                        href={`${CASE_STUDY_HASH}${project.caseStudy.slug}`}
                        onClick={() => { openedHere.current = true; }}
                        className="btn-secondary"
                      >
                        View Case Study
                        <TbArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                )}

                {/* Minimal corner accents */}
                <div className="absolute top-2 left-2 w-3 h-3 border-l border-t border-cyan-400/40"></div>
                <div className="absolute top-2 right-2 w-3 h-3 border-r border-t border-cyan-400/40"></div>
                <div className="absolute bottom-2 left-2 w-3 h-3 border-l border-b border-cyan-400/40"></div>
                <div className="absolute bottom-2 right-2 w-3 h-3 border-r border-b border-cyan-400/40"></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {openProject && (
        <Suspense fallback={null}>
          <CaseStudy key={openSlug} project={openProject} onClose={handleCaseStudyClosed} />
        </Suspense>
      )}
    </div>
  );
};

export default Projects;
