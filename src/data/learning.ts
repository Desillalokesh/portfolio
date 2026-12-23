import { TbBriefcase, TbCloud, TbInfinity, TbTargetArrow, TbTopologyStar3 } from 'react-icons/tb';
import type { LearningItem } from '../types/portfolio';

// Learning interests, shown separately from the hands-on technology stack.
export const LEARNING: LearningItem[] = [
  { title: 'Advanced System Design', icon: TbTopologyStar3 },
  { title: 'Cloud Infrastructure', icon: TbCloud },
  { title: 'DevOps & CI/CD', icon: TbInfinity },
  { title: 'Forward Deployed Engineering', icon: TbTargetArrow },
  { title: 'Business-Oriented Software Engineering', icon: TbBriefcase },
];
