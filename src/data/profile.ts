import { FaInstagram, FaLinkedin } from 'react-icons/fa';
import { TbArrowDown, TbDownload, TbMail } from 'react-icons/tb';
import type { Profile } from '../types/portfolio';
import { yearsOfExperience } from '../utils/duration';
import { CAREER_START, CURRENT_COMPANY } from './experience';
import { PROJECTS } from './projects';

// A file inside /public. Rebuild it from resume/resume.html with `npm run resume`; null hides the resume buttons.
const RESUME_FILE: string | null = 'Lokesh-Desilla-Resume.pdf';
const RESUME_URL = RESUME_FILE && `${import.meta.env.BASE_URL}${RESUME_FILE}`;

// Distinct industries across the case studies, so the stat always matches the projects shown.
const INDUSTRY_COUNT = new Set(
  PROJECTS.map((project) => project.caseStudy?.meta.find((item) => item.label === 'Industry')?.value).filter(Boolean),
).size;

export const PROFILE: Profile = {
  name: 'Lokesh Desilla',
  title: 'Full Stack Software Engineer',
  company: CURRENT_COMPANY,
  status: 'Open to opportunities',
  resumeUrl: RESUME_URL,
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lokesh-desilla-48245b278/', icon: FaLinkedin },
    { label: 'Instagram', href: 'https://www.instagram.com/amigo_lokii/', icon: FaInstagram },
  ],
  rotatingTitles: [
    'Full Stack Developer',
    'Mobile Application Developer',
    'SaaS Developer',
    'API & Integration Developer',
    'Aspiring Forward Deployed Engineer',
  ],
  tagline: 'Building scalable systems. Solving real-world problems. Delivering meaningful digital experiences.',
  intro:
    'Full Stack Software Engineer specializing in scalable web applications, cross-platform mobile development, SaaS platforms and API integrations. Passionate about transforming complex business requirements into reliable, efficient and user-centric software solutions.',
  stats: [
    // Counted from the first role, internship included; updates on the 1st of each month.
    { value: yearsOfExperience(CAREER_START), label: 'Years of Experience' },
    // skills.ts lists more than 50 entries, so 30+ stays a conservative figure.
    { value: '30+', label: 'Technologies & Tools' },
    { value: String(INDUSTRY_COUNT), label: 'Industry Domains' },
  ],
  actions: [
    { label: 'Explore My Work', href: '#projects', variant: 'primary', icon: TbArrowDown },
    { label: 'Download Resume', href: RESUME_URL, variant: 'secondary', icon: TbDownload, download: true },
    { label: 'Get In Touch', href: '#contact', variant: 'secondary', icon: TbMail },
  ],
  about: [
    'I’m Lokesh Desilla, a **Full Stack Software Engineer** with hands-on experience in building scalable web applications, cross-platform mobile applications and business-focused software solutions.',
    'My expertise spans frontend and backend development, **REST API architecture**, database management, **multi-tenant SaaS platforms**, **offline-first mobile applications**, third-party integrations and data analytics.',
    'At **Mahiti Infotech**, and before that at its sister company **SocialBytes Technologies**, I have worked on real-world applications across multiple industry domains, contributing to feature development, system integrations, performance improvements, production troubleshooting and software delivery.',
    'I enjoy understanding complex business requirements and transforming them into reliable, maintainable and user-centric technical solutions. I believe great engineering goes beyond writing code — it involves understanding the problem, designing the right solution and delivering measurable value.',
    'I’m continuously expanding my knowledge in system design, cloud infrastructure, DevOps and business-oriented engineering, with a long-term goal of becoming a **Forward Deployed Engineer**.',
  ],
};
