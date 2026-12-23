import { lazy, useEffect, useState } from "react";
import { CONTACT } from "../constants";
import { motion } from "framer-motion";
import { RiMailLine, RiMapPinLine } from "react-icons/ri";
import Lazy3D from "./three/Lazy3D";
import GlobeFallback from "./three/GlobeFallback";

const GlobeScene = lazy(() => import("./three/GlobeScene"));

// _gotcha is Formspree's honeypot: hidden from people, so a filled value marks a bot and Formspree drops it.
const EMPTY_FORM = { name: '', email: '', subject: '', message: '', _gotcha: '' };

const Contact = () => {
    const [formData, setFormData] = useState(EMPTY_FORM);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    // Hide the success or error message after a few seconds.
    useEffect(() => {
        if (!submitStatus) return undefined;
        const timer = setTimeout(() => setSubmitStatus(null), 5000);
        return () => clearTimeout(timer);
    }, [submitStatus]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            const response = await fetch('https://formspree.io/f/mandyroq', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setSubmitStatus('success');
                setFormData(EMPTY_FORM);
            } else {
                setSubmitStatus('error');
            }
        } catch {
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div id="contact" className="border-t border-white/10 pb-20">
            <p className="mt-20 eyebrow">
                Let’s work together
            </p>
            <motion.h2
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5 }}
                className="section-title mb-16"
            >
                <span className="text-white">
                    Get In Touch
                </span>
            </motion.h2>

            <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                {/* Contact Information */}
                <motion.div
                    whileInView={{ opacity: 1, y: 0 }}
                    initial={{ opacity: 0, y: 50 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8"
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                        {/* Location */}
                        <div className="flex items-center gap-4 p-4 border border-white/10 rounded-lg bg-slate-900/40 hover:border-purple-500/50 transition-colors duration-300">
                            <RiMapPinLine className="shrink-0 text-2xl text-purple-400" />
                            <div className="min-w-0">
                                <h3 className="text-sm text-white/60">Location</h3>
                                <p className="text-white/85">{CONTACT.address}</p>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="flex items-center gap-4 p-4 border border-white/10 rounded-lg bg-slate-900/40 hover:border-purple-500/50 transition-colors duration-300">
                            <RiMailLine className="shrink-0 text-2xl text-purple-400" />
                            <div className="min-w-0">
                                <h3 className="text-sm text-white/60">Email</h3>
                                <a
                                    href={`mailto:${CONTACT.email}`}
                                    className="break-words text-white/85 hover:text-purple-400 transition-colors"
                                >
                                    {CONTACT.email}
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    whileInView={{ opacity: 1, y: 0 }}
                    initial={{ opacity: 0, y: 50 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <div className="rounded-xl border border-white/10 bg-slate-900/50 p-6 sm:p-8 backdrop-blur-sm">
                        <h3 className="mb-6 text-center text-2xl font-semibold text-white">Send a Message</h3>
                        
                        {submitStatus === 'success' && (
                            <div className="mb-6 p-4 bg-green-900/20 border border-green-500/50 rounded-lg text-green-400 text-sm text-center">
                                Message sent successfully!
                            </div>
                        )}
                        
                        {submitStatus === 'error' && (
                            <div className="mb-6 p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-400 text-sm text-center">
                                Failed to send message. Please try again.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Honeypot: hidden from people and screen readers; bots tend to fill it */}
                            <input
                                type="text"
                                name="_gotcha"
                                value={formData._gotcha}
                                onChange={handleChange}
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                className="hidden"
                            />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="form-label">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="form-input"
                                        placeholder="Your name"
                                    />
                                </div>
                                
                                <div>
                                    <label htmlFor="email" className="form-label">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="form-input"
                                        placeholder="you@example.com"
                                    />
                                </div>
                            </div>
                            
                            <div>
                                <label htmlFor="subject" className="form-label">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="form-input"
                                    placeholder="What's this about?"
                                />
                            </div>
                            
                            <div>
                                <label htmlFor="message" className="form-label">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="6"
                                    className="form-input resize-none"
                                    placeholder="Your message..."
                                />
                            </div>
                            
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="btn-primary w-full py-3 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>
                </motion.div>
              </div>

              {/* 3D globe on large screens; a static globe where 3D is off */}
              <Lazy3D
                  scene={GlobeScene}
                  fallback={<GlobeFallback />}
                  className="relative hidden lg:block h-[560px]"
              />
            </div>
        </div>
    );
};

export default Contact;