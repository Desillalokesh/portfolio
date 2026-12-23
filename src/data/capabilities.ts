import {
  TbBug,
  TbBuildingCommunity,
  TbChartBar,
  TbCode,
  TbDatabase,
  TbDeviceMobile,
  TbPlugConnected,
  TbServerCog,
  TbWifiOff,
} from 'react-icons/tb';
import type { Capability } from '../types/portfolio';

export const CAPABILITIES: Capability[] = [
  {
    title: 'Full Stack Web Development',
    description: 'Building complete features end to end, from React interfaces to Django and Node.js APIs and the databases behind them.',
    icon: TbCode,
  },
  {
    title: 'Cross-Platform Mobile Development',
    description: 'Building iOS and Android apps from a single React Native and Expo codebase, with builds managed through EAS.',
    icon: TbDeviceMobile,
  },
  {
    title: 'Multi-Tenant SaaS Architecture',
    description: 'Building SaaS features where each tenant’s data, roles and permissions stay isolated, using role-based access control.',
    icon: TbBuildingCommunity,
  },
  {
    title: 'Offline-First Application Development',
    description: 'Mobile apps that keep working without a connection, storing data locally in SQLite and syncing it once the device is back online.',
    icon: TbWifiOff,
  },
  {
    title: 'REST API Development & Integrations',
    description: 'Designing and documenting REST APIs with Django REST Framework and Express, and connecting services such as Shopify, Sesami and Mapbox.',
    icon: TbPlugConnected,
  },
  {
    title: 'Database Design & Management',
    description: 'Modelling and maintaining data in PostgreSQL, MySQL, SQLite and MongoDB, and keeping it in sync across web and mobile clients.',
    icon: TbDatabase,
  },
  {
    title: 'Data Analytics & Visualization',
    description: 'Turning business data into dashboards and charts with Apache Superset, Google Analytics 4, Chart.js and ApexCharts.',
    icon: TbChartBar,
  },
  {
    title: 'Production Troubleshooting',
    description: 'Tracing and resolving issues in live applications, from reproducing a bug to shipping and checking the fix.',
    icon: TbBug,
  },
  {
    title: 'Deployment & Infrastructure',
    description: 'Deploying and maintaining applications with Docker, Jenkins and Linux servers, with file storage on AWS S3.',
    icon: TbServerCog,
  },
];
