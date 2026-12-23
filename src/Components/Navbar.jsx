import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TbDownload, TbMenu2, TbX } from "react-icons/tb";
import logo from "../assets/personal/pic.webp";
import { PROFILE } from "../data/profile";
import SocialLinks from "./SocialLinks";

const LINKS = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#technologies" },
    { label: "Work", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

const SECTION_IDS = LINKS.map((link) => link.href.slice(1));

// Id of the section crossing the middle of the screen.
function useActiveSection(ids) {
    const [active, setActive] = useState(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
            { rootMargin: "-45% 0px -50% 0px" },
        );
        ids.forEach((id) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });
        return () => observer.disconnect();
    }, [ids]);

    return active;
}

const ResumeButton = ({ className = "" }) =>
    PROFILE.resumeUrl && (
        <a href={PROFILE.resumeUrl} download className={`btn-primary px-4 py-2 text-sm ${className}`}>
            <TbDownload aria-hidden="true" className="h-4 w-4" />
            Resume
        </a>
    );

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const active = useActiveSection(SECTION_IDS);

    useEffect(() => {
        if (!menuOpen) return undefined;
        const closeOnEscape = (event) => event.key === "Escape" && setMenuOpen(false);
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [menuOpen]);

    const linkClass = (href) =>
        `rounded-lg px-3 py-2 font-medium transition-colors duration-300 ${
            active === href.slice(1) ? "text-cyan-300" : "text-white/70 hover:text-white"
        }`;

    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="sticky top-0 z-40 -mx-4 border-b border-white/10 bg-slate-950/70 px-4 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
        >
            <nav aria-label="Main" className="flex h-16 items-center justify-between gap-4">
                <a href="#home" className="flex items-center gap-3">
                    <img
                        src={logo}
                        alt=""
                        width="40"
                        height="40"
                        className="h-10 w-10 rounded-full border border-white/15 object-cover"
                    />
                    <span className="font-display text-lg font-semibold text-white">{PROFILE.name}</span>
                </a>

                <ul className="hidden items-center gap-1 text-sm lg:flex">
                    {LINKS.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className={linkClass(link.href)}
                                aria-current={active === link.href.slice(1) ? "true" : undefined}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="hidden items-center gap-2 lg:flex">
                    <SocialLinks />
                    <ResumeButton className="ml-2" />
                </div>

                <button
                    type="button"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white lg:hidden"
                >
                    {menuOpen ? <TbX aria-hidden="true" className="h-5 w-5" /> : <TbMenu2 aria-hidden="true" className="h-5 w-5" />}
                </button>
            </nav>

            {menuOpen && (
                <div id="mobile-menu" className="border-t border-white/10 pb-4 lg:hidden">
                    <ul className="flex flex-col gap-1 pt-3 text-base">
                        {LINKS.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} onClick={() => setMenuOpen(false)} className={`block ${linkClass(link.href)}`}>
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-3 flex items-center gap-2 px-3">
                        <SocialLinks />
                        <ResumeButton className="ml-auto" />
                    </div>
                </div>
            )}
        </motion.header>
    );
};

export default Navbar;
