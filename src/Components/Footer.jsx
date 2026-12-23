import { motion } from 'framer-motion';
import { TbArrowUp } from 'react-icons/tb';
import { PROFILE } from '../data/profile';
import SocialLinks from './SocialLinks';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="border-t border-white/10 py-8">
            <motion.div
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row justify-between items-center gap-6"
            >
                {/* Copyright Section */}
                <p className="text-center md:text-left text-sm text-white/60">
                    © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
                </p>

                {/* Social Links */}
                <div className="flex items-center gap-3">
                    <SocialLinks />
                </div>

                {/* Back to Top Button */}
                <button type="button" onClick={scrollToTop} className="btn-secondary px-4 py-2 text-sm">
                    Back to top
                    <TbArrowUp aria-hidden="true" className="h-4 w-4" />
                </button>
            </motion.div>
        </footer>
    );
};

export default Footer;
