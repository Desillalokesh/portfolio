import aboutme from '../assets/personal/aboutme.webp'
import { motion } from 'framer-motion'
import { PROFILE } from '../data/profile'
import Highlighted from './Highlighted'

const About = () => {
    return (
        <section id="about" className='border-b border-white/10 pb-16 relative'>
            {/* Section Title */}
            <p className="eyebrow">
                Introduction
            </p>
            <motion.h2
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='section-title mb-12'>
                <span className="text-white">
                    About Me
                </span>
            </motion.h2>

            <div className="flex flex-wrap lg:flex-nowrap gap-8 lg:gap-12">
                {/* Image Section - LEFT SIDE */}
                <motion.div
                    whileInView={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="w-full lg:w-1/2 lg:order-1">
                    <div className='flex items-center justify-center lg:justify-start'>
                        <div className="relative group">
                            {/* Subtle hover glow */}
                            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-blue-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Image container */}
                            <div className="relative bg-slate-900/80 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-4 shadow-xl">
                                {/* Corner accents */}
                                <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-cyan-400/70"></div>
                                <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-cyan-400/70"></div>
                                <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-cyan-400/70"></div>
                                <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-cyan-400/70"></div>

                                <img
                                    src={aboutme}
                                    alt={PROFILE.name}
                                    className="rounded-xl w-full max-w-md h-auto"
                                    width="400"
                                    height="400"
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Text Section - RIGHT SIDE */}
                <motion.div
                    whileInView={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: 50 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="w-full lg:w-1/2 lg:order-2">
                    <div className="flex justify-center lg:justify-start h-full">
                        <div className="relative w-full lg:flex lg:items-center">
                            <div className="relative bg-slate-900/60 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-8 shadow-xl h-full flex items-center">
                                <div className="space-y-5 relative w-full">
                                    {/* Content */}
                                    {PROFILE.about.map((paragraph, index) => (
                                        <p key={index} className='text-lg leading-relaxed text-white/85'>
                                            <Highlighted text={paragraph} />
                                        </p>
                                    ))}

                                    {/* Status Indicator */}
                                    {PROFILE.status && (
                                        <div className="flex items-center gap-2 pt-4 border-t border-white/10 text-sm">
                                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                            <span className="text-green-400 font-medium">{PROFILE.status}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Minimal corner accents */}
                                <div className="absolute top-2 left-2 w-3 h-3 border-l border-t border-cyan-400/40"></div>
                                <div className="absolute top-2 right-2 w-3 h-3 border-r border-t border-cyan-400/40"></div>
                                <div className="absolute bottom-2 left-2 w-3 h-3 border-l border-b border-cyan-400/40"></div>
                                <div className="absolute bottom-2 right-2 w-3 h-3 border-r border-b border-cyan-400/40"></div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default About
