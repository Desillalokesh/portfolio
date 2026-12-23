import { FaAws, FaCss3Alt } from 'react-icons/fa';
import {
  SiApachesuperset,
  SiAxios,
  SiBootstrap,
  SiCelery,
  SiChartdotjs,
  SiDjango,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFormik,
  SiGit,
  SiGithub,
  SiGitlab,
  SiGoogleanalytics,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiJsonwebtokens,
  SiLinux,
  SiMapbox,
  SiMeilisearch,
  SiMilvus,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiRedis,
  SiRedux,
  SiShopify,
  SiSqlite,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiZod,
} from 'react-icons/si';
import { TbApi, TbCalendarTime, TbChartLine, TbChecklist, TbShieldLock, TbSql } from 'react-icons/tb';
import type { Skill, SkillCategory } from '../types/portfolio';

// Technologies without an official icon use a neutral one in NEUTRAL.
const NEUTRAL = '#CBD5E1';
const LIGHT = '#E5E7EB';

// Ordered so cards in each row of the three-column grid hold a similar number of tiles.
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', icon: SiPython, color: '#5A9FD4' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'TypeScript', icon: SiTypescript, color: '#4A90E2' },
      { name: 'SQL', icon: TbSql, color: NEUTRAL },
    ],
  },
  {
    title: 'Frontend Development',
    skills: [
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#4F8FF7' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#A07CDB' },
      { name: 'Vite', icon: SiVite, color: '#8A90FF' },
    ],
  },
  {
    title: 'Mobile Development',
    skills: [
      { name: 'React Native', icon: SiReact, color: '#61DAFB' },
      { name: 'Expo', icon: SiExpo, color: LIGHT },
      { name: 'Expo SQLite', icon: SiSqlite, color: '#44A8E0' },
      { name: 'EAS', icon: SiExpo, color: LIGHT },
    ],
  },
  {
    title: 'Backend Development',
    skills: [
      { name: 'Django', icon: SiDjango, color: '#44B78B' },
      { name: 'Django REST Framework', icon: SiDjango, color: '#E36767' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#6CC24A' },
      { name: 'Express.js', icon: SiExpress, color: LIGHT },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#6B8FE8' },
      { name: 'MySQL', icon: SiMysql, color: '#5D9BD1' },
      { name: 'SQLite', icon: SiSqlite, color: '#44A8E0' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    ],
  },
  {
    title: 'API Development & Security',
    skills: [
      { name: 'REST APIs', icon: TbApi, color: NEUTRAL },
      { name: 'JWT', icon: SiJsonwebtokens, color: '#FB015B' },
      { name: 'RBAC', icon: TbShieldLock, color: NEUTRAL },
      { name: 'Swagger', icon: SiSwagger, color: '#85EA2D' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
    ],
  },
  {
    title: 'Forms & Validation',
    skills: [
      { name: 'React Hook Form', icon: SiReacthookform, color: '#EC5990' },
      { name: 'Formik', icon: SiFormik, color: '#5B9BF8' },
      { name: 'Zod', icon: SiZod, color: '#7A9BE0' },
      { name: 'Yup', icon: TbChecklist, color: NEUTRAL },
    ],
  },
  {
    title: 'Analytics & Visualization',
    skills: [
      { name: 'Apache Superset', icon: SiApachesuperset, color: '#20A6C9' },
      { name: 'Google Analytics 4', icon: SiGoogleanalytics, color: '#F9AB00' },
      { name: 'Chart.js', icon: SiChartdotjs, color: '#FF6384' },
      { name: 'ApexCharts', icon: TbChartLine, color: NEUTRAL },
    ],
  },
  {
    title: 'DevOps & Infrastructure',
    skills: [
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Jenkins', icon: SiJenkins, color: '#E2665B' },
      { name: 'Linux', icon: SiLinux, color: '#FCC624' },
      { name: 'AWS S3', icon: FaAws, color: '#FF9900' },
    ],
  },
  {
    title: 'State & Data Management',
    skills: [
      { name: 'Redux Toolkit', icon: SiRedux, color: '#A07CDB' },
      { name: 'TanStack Query', icon: SiReactquery, color: '#FF4154' },
      { name: 'Axios', icon: SiAxios, color: '#9B83F2' },
    ],
  },
  {
    title: 'Caching & Background Processing',
    skills: [
      { name: 'Redis', icon: SiRedis, color: '#FF4438' },
      { name: 'Celery', icon: SiCelery, color: '#7BC86C' },
    ],
  },
  {
    title: 'Search Technologies',
    skills: [
      { name: 'Meilisearch', icon: SiMeilisearch, color: '#FF5CAA' },
      { name: 'Milvus', icon: SiMilvus, color: '#00A1EA' },
    ],
  },
  {
    title: 'Third-Party Integrations',
    skills: [
      { name: 'Shopify', icon: SiShopify, color: '#95BF47' },
      { name: 'Sesami', icon: TbCalendarTime, color: NEUTRAL },
      { name: 'Mapbox', icon: SiMapbox, color: '#6E8BFF' },
    ],
  },
  {
    title: 'Version Control',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: LIGHT },
      { name: 'GitLab', icon: SiGitlab, color: '#FC6D26' },
    ],
  },
];

// Shown as 3D balls above the full list. Names must match entries in SKILL_CATEGORIES.
const FEATURED_NAMES = [
  'Python',
  'JavaScript',
  'TypeScript',
  'React.js',
  'Expo',
  'Django',
  'Node.js',
  'PostgreSQL',
  'Tailwind CSS',
  'Redux Toolkit',
  'Docker',
  'Git',
];

export const FEATURED_SKILLS: Skill[] = FEATURED_NAMES.map((name) => {
  const skill = SKILL_CATEGORIES.flatMap((category) => category.skills).find((item) => item.name === name);
  if (!skill) throw new Error(`Featured skill "${name}" is not in SKILL_CATEGORIES`);
  return skill;
});
