import { PROFILE } from "../data/profile";

// Profile links shared by the navbar and footer.
const SocialLinks = ({ className = "" }) =>
    PROFILE.socials.map((social) => {
        const Icon = social.icon;
        return (
            <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={`grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-white/70 transition-colors duration-300 hover:border-cyan-400/60 hover:text-white ${className}`}
            >
                <Icon aria-hidden="true" className="h-5 w-5" />
            </a>
        );
    });

export default SocialLinks;
