import atosImage from '../assets/projects/atos.svg';
import conveneImage from '../assets/projects/convene.svg';
import gtmsImage from '../assets/projects/gtms.svg';
import hffImage from '../assets/projects/hff.svg';
import raahiImage from '../assets/projects/raahi.svg';
import type { Project } from '../types/portfolio';

// Cover images are illustrations; swap in real screenshots when they are available.

const ATOS: Project = {
  title: 'ATOS',
  shortName: 'ATOS',
  image: atosImage,
  imageAlt: 'Illustration of a studio booking calendar, an aura reading with chakra points and ritual product cards',
  label: 'Professional Project',
  platforms: ['Web'],
  description:
    'Web platform for a multi-location wellness studio business: bookings and therapist scheduling, a guided in-studio aura reading session, ritual and product recommendations, and admin reporting, integrated with Sesami, Shopify and HubSpot.',
  technologies: ['Django', 'Django REST Framework', 'React', 'TypeScript', 'PostgreSQL', 'Tailwind CSS', 'Shopify GraphQL API', 'HubSpot API'],
  highlights: [
    'Role-based, multi-studio platform for owners, managers, front desk and therapists',
    'Booking platform, Shopify commerce and HubSpot CRM integrations',
    'Cut guest-session database queries from 520 to 88',
    'I built the React web app, the REST API layer and the integrations',
  ],
  caseStudy: {
    slug: 'atos',
    meta: [
      { label: 'Industry', value: 'Health & Wellness' },
      { label: 'Platform', value: 'Web, responsive for desktop and tablet' },
      { label: 'My Role', value: 'Full Stack Developer: React frontend, REST API and integrations' },
      { label: 'Team', value: 'Team project at Mahiti Infotech and SocialBytes Technologies' },
      { label: 'Architecture', value: 'Django REST API and React SPA, multi-tenant (enterprise and studio) with role-based access' },
    ],
    overview: [
      'ATOS is a web platform for a multi-location wellness studio business that offers aura readings. It brings the studio’s daily operations and the guest’s in-studio experience into one system: bookings and therapist scheduling, a client directory, imported aura reading reports, a guided on-screen guest session, ritual and product recommendations, and retail and performance reporting.',
      'It is a team project. Teammates built the aura report extraction pipeline, the guest-facing content library and the printable blueprint. My part was the React web app, the versioned REST API it runs on, the booking, Shopify and HubSpot integrations, and rebuilding the guest session on the new frontend.',
    ],
    problem: [
      'Online bookings, retail sales and CRM contacts lived in separate third-party tools, so staff needed one system that ties them together around the guest.',
      'Aura readings arrive as PDF reports from third-party scanning software, so results could not be compared over time or presented interactively.',
      'Front desk staff needed to assign therapists, plan shifts and book walk-ins around rooms and service buffers, even when the online booking tool is unavailable.',
      'Product sales made after a reading had to be credited to that reading and to the staff member who rang them up.',
      'Owners, enterprise admins, analysts, studio managers, front desk and therapists each needed access scoped to their enterprise or studio.',
    ],
    solution:
      'A Django REST Framework API behind a React single-page app. Each role signs in to its own workspace: therapists get a calendar, guest context and their own performance figures; front desk gets day assignment, shift planning and a live schedule that computes open times; managers and enterprise roles get an admin console and reports. Bookings from the external booking tool arrive by webhook and are normalised into one booking model, Shopify products, orders and point-of-sale sales are synced so sales can be attributed to readings, and parsed aura reports drive a 12-stage guest session ending in ritual and product recommendations with a Shopify checkout link.',
    responsibilities: [
      'Built the React 19 and TypeScript web app from scratch (Vite, Tailwind CSS, TanStack Query, React Router): role-based shell and navigation, therapist, front desk and studio dashboards, client directory, bookings, readings and the admin console.',
      'Designed and built the versioned REST API in Django REST Framework, with session authentication, role- and studio-scoped permissions, and automated tests for bookings, desk, admin, readings, performance and sales endpoints.',
      'Migrated the remaining server-rendered Django screens to React while keeping every old URL working through redirects, split the repository into backend and frontend, and updated the Jenkins pipeline to build the frontend.',
      'Created the integrations app: booking-platform webhook ingestion through a canonical booking model, guest matching by email, phone or Shopify ID, external ID mapping, sync logs, mock fixtures and setup commands.',
      'Built front desk scheduling: day assignment with an audit trail, weekly shift planning, open-slot booking that respects shifts, service buffers and rooms, reschedule, cancel and check-in, and an outbox that queues each change for the booking platform.',
      'Integrated the Shopify Admin GraphQL API: product and stock sync, checkout links tagged with the session, order and point-of-sale sync with staff attribution, a store sales report and a therapist performance dashboard.',
      'Extended the HubSpot CRM sync to guest and invitation contacts with a retry command, and built guest and invitation management with code-based account activation.',
      'Rebuilt the 12-stage guest session in React, driven by each guest’s reading data, with figure art, chart screens, ritual adjustments, a product list and a summary board.',
      'Improved speed and accuracy: cut guest-session database queries from 520 to 88 (measured during development) with batched queries and new indexes, added lazy-loaded routes and server-side paging, sorting and CSV export, and read chart values from bar heights with a dry-run/rollback backfill command.',
      'Evaluated booking platforms against the client’s test scenarios and wrote the setup and sync guides for the booking tool and Shopify.',
    ],
    modules: [
      {
        title: 'Guest Session',
        items: [
          '12-stage guided journey plus a summary board',
          'Screens personalised from the guest’s aura report',
          'Figure art for human and pet readings',
          'Adjustable ritual recommendations saved per session',
          'Product list with stock labels and a Shopify checkout link',
          'Full-screen presentation mode',
        ],
      },
      {
        title: 'Therapist Workspace',
        items: [
          'Day, week and month calendar with room filter and search',
          'Next-appointment card with guest context',
          'Start or resume a session from a booking',
          'Personal performance: readings, guests, revenue and product sales',
          'Guest profile with drag-and-drop report import',
        ],
      },
      {
        title: 'Front Desk & Scheduling',
        items: [
          'Today view of the studio’s bookings',
          'Day assignment of bookings to therapists, with change history',
          'Weekly shift planning with copy-last-week',
          'Week grid by therapist or room with bookable open times',
          'Reschedule, cancel, check-in and no-show, queued for the booking platform',
        ],
      },
      {
        title: 'Clients & Readings',
        items: [
          'Client directory with server-side search, sorting, paging and CSV export',
          'Reading detail with charts and import metadata',
          'Comparison across a guest’s readings',
          'Printable blueprint PDF (built by teammates)',
        ],
      },
      {
        title: 'Admin Console',
        items: [
          'Enterprises with branding and service offers',
          'Studios with hours, service spaces and mapped services',
          'Users and roles scoped by enterprise or studio',
          'Invitation codes with self-activation',
          'Multi-location and store sales reports',
        ],
      },
      {
        title: 'Integrations',
        items: [
          'Booking-platform webhooks into a canonical booking model',
          'Outbox queue for booking changes made in the platform',
          'Shopify Admin GraphQL: products, stock, online orders and POS sales',
          'HubSpot CRM sync for enterprises, studios and contacts',
          'Sync log, mock ingest tool and fixtures',
        ],
      },
      {
        title: 'Aura Report Processing (built by teammates)',
        items: [
          'PDF upload with background processing and progress polling',
          'OCR and image analysis to read chart values',
          'Background removal for guest photos',
          'Versioned content library for guest-facing copy',
        ],
      },
    ],
    architecture: [
      'Django 5.2 backend exposing a versioned REST API with Django REST Framework and session authentication',
      'React 19 and TypeScript single-page app built with Vite, with each page lazily loaded and the API served from the same origin',
      'Multi-tenant data model (enterprise and studio) with six scoped roles, resolved per request into an access context that filters every query',
      'Connectors map inbound bookings into a canonical shape, with idempotent upserts through external ID mappings and a sync log',
      'Outbound booking changes go through an outbox that holds a booking’s later changes until earlier ones succeed',
      'Shopify, outbox and HubSpot jobs run as Django management commands; long PDF processing runs in the background with status polling',
      'PostgreSQL database, and a Jenkins pipeline that builds the frontend before running migrations',
    ],
    challenges: [
      {
        title: 'Keeping Two Booking Systems in Step',
        description:
          'Bookings can start in the platform or in the external booking tool. Webhooks are upserted by external ID, desk changes are queued in an outbox, and the booking tool’s echo of a platform-made booking is matched back instead of creating a duplicate.',
      },
      {
        title: 'Computing Open Times Locally',
        description:
          'Free slots are calculated from each therapist’s shift, existing bookings widened by set-up and reset buffers, and room availability, so the desk can keep booking when the external tool is unreachable. The slot is re-checked at booking time.',
      },
      {
        title: 'Attributing Retail Sales to Readings',
        description:
          'In-store sales carry no link to a reading, so staff add a booking reference to the order note. The sync credits the right guest, and unknown or multi-guest references go to a queue for a manager to link.',
      },
      {
        title: 'Replacing the UI Without Breaking Links',
        description:
          'Every old Django page keeps its URL and redirects to its React route with the query string preserved, and API writes reuse the same forms and permission checks as the pages they replaced.',
      },
      {
        title: 'Correcting Misread Chart Values',
        description:
          'Chart levels read by OCR of small digits could be wrong. The extractor now measures bar heights with OCR as a fallback, and a backfill command re-reads stored reports with a dry-run mode and a rollback file.',
      },
    ],
    techStack: [
      { title: 'Backend', items: ['Python 3.12', 'Django 5.2', 'Django REST Framework', 'PostgreSQL', 'django-import-export'] },
      { title: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'React Router', 'React Hook Form', 'Zod', 'Radix UI'] },
      { title: 'Document & Image Processing', items: ['PyMuPDF', 'RapidOCR', 'OpenCV', 'Pillow', 'rembg', 'WeasyPrint'] },
      { title: 'Integrations', items: ['Sesami webhooks', 'Shopify Admin GraphQL API', 'HubSpot CRM API'] },
      { title: 'DevOps & Tooling', items: ['Jenkins', 'GitLab', 'systemd', 'Apache', 'Ruff', 'Oxlint'] },
    ],
    roadmap: [
      'Send queued booking changes to the booking platform through its API',
      'Show the booking platform’s online availability in the desk schedule',
      'Per-service session workflows, intake forms and reminder rules',
      'Dated studio holidays and per-unit equipment inventory',
    ],
    status:
      'In active development and deployed to development and staging. Inbound booking sync and the Shopify and HubSpot integrations are built; outbound booking sync is planned.',
  },
};

const GTMS: Project = {
  title: 'Global Transport Management System',
  shortName: 'GTMS',
  image: gtmsImage,
  imageAlt: 'Illustration of a shipment route map, a shipment status list, transporter bids and the transporter mobile app',
  label: 'Personal SaaS Project',
  platforms: ['Web', 'Mobile'],
  description:
    'An end-to-end multi-tenant transportation and logistics management platform that connects businesses and transporters through a centralized ecosystem featuring a transport marketplace, shipment management, GPS tracking, role-based access control and a dedicated transporter mobile application.',
  technologies: ['React.js', 'TypeScript', 'Django REST Framework', 'React Native', 'Expo', 'Mapbox', 'Docker'],
  highlights: [
    'Independently developed multi-tenant SaaS platform',
    'Transport marketplace with bidding and order-to-shipment workflows',
    'Dynamic role-based access control',
    'GPS-based transporter tracking and public consignment tracking',
  ],
  caseStudy: {
    slug: 'gtms',
    meta: [
      { label: 'Industry', value: 'Transportation, Logistics & Supply Chain' },
      { label: 'Platform', value: 'Web application and mobile application' },
      { label: 'My Role', value: 'Full Stack & Mobile Application Developer' },
      { label: 'Team', value: 'Independently developed' },
      { label: 'Architecture', value: 'Multi-tenant SaaS' },
    ],
    overview: [
      'Global Transport Management System (GTMS) is a SaaS-based logistics management platform designed to simplify and digitalize transportation operations.',
      'The platform brings businesses, transporters, administrators and operational users together within a centralized system. It provides capabilities for managing transportation requests, marketplace bidding, shipments, drivers, vehicles, organizational resources and shipment tracking.',
      'GTMS is designed with a multi-tenant architecture, allowing multiple organizations to operate independently within a shared application infrastructure while maintaining tenant-specific data access and permissions. It includes a web application for business and administrative operations and a dedicated mobile application for transporter workflows and GPS-based tracking.',
    ],
    problem: [
      'Transportation operations frequently depend on manual communication between businesses and transporters.',
      'Planning and record keeping often live in spreadsheets.',
      'Shipment tracking is spread across fragmented systems.',
      'Operational workflows are disconnected from one another.',
    ],
    solution:
      'GTMS brings these workflows into one platform, giving businesses and transporters a shared, tenant-aware system for requests, bidding, shipments and tracking.',
    solutionPoints: [
      'Centralized transportation operations',
      'Improved coordination between businesses and transporters',
      'Digital transportation request and bidding workflows',
      'Shipment lifecycle visibility',
      'GPS-based shipment tracking',
      'Organization-specific access control',
      'Centralized operational reporting',
      'Reduced dependency on manual processes',
    ],
    responsibilities: [
      'Product planning and requirement analysis',
      'System architecture design',
      'Database schema design',
      'Frontend application development',
      'Backend REST API development',
      'Mobile application development',
      'Multi-tenant architecture implementation',
      'Authentication and authorization',
      'Business workflow implementation',
      'GPS and map integration',
      'Analytics and reporting architecture',
      'Docker-based deployment',
      'Application debugging and testing',
      'Version control and repository management',
    ],
    modules: [
      {
        title: 'Multi-Tenant Architecture',
        items: [
          'Organization registration and onboarding',
          'Tenant-specific data access',
          'Super administrator approval workflows',
          'Tenant profile management',
          'Organization activation and deactivation',
          'Subscription management foundation',
        ],
      },
      {
        title: 'Authentication & Authorization',
        items: [
          'JWT-based authentication',
          'Role-based access control with dynamic roles and permissions',
          'User management, activation and deactivation',
          'Protected routes and API endpoints',
          'Profile completion and tenant approval validation',
          'Audit logging',
        ],
      },
      {
        title: 'Master Data Management',
        items: [
          'Branches and warehouses',
          'Routes and drivers',
          'Vehicle, service and package types',
          'Organizational profile management',
        ],
      },
      {
        title: 'Transport Marketplace',
        items: [
          'Transportation request creation',
          'Marketplace order discovery',
          'Transporter bidding workflows',
          'Bid and order management',
          'Business and transporter coordination',
        ],
      },
      {
        title: 'Shipment Management',
        items: [
          'Order-to-shipment conversion',
          'Shipment creation, status updates and lifecycle management',
          'Consignment-based tracking',
          'Proof of delivery upload',
          'Public shipment tracking endpoints',
        ],
      },
      {
        title: 'GPS & Location Tracking',
        items: [
          'GPS-based location tracking',
          'Map-based shipment visualization',
          'Transporter mobile location integration',
          'Location-aware transportation workflows',
          'Mapbox integration',
        ],
      },
      {
        title: 'Analytics & Reporting',
        items: [
          'Centralized analytics module',
          'Operational dashboard foundation',
          'Shipment and transportation reporting',
          'Materialized views and analytics refresh services',
        ],
      },
      {
        title: 'Notifications',
        items: [
          'Centralized notification management',
          'Workflow-based notification capabilities',
          'User and organizational communication foundation',
        ],
      },
    ],
    architecture: [
      'Web frontend for administrative and business operations',
      'Mobile application for transporter operations',
      'Centralized Django REST API backend that both clients call over REST',
      'Authentication and authorization layer',
      'Tenant-aware business logic',
      'Relational database layer',
      'Analytics and reporting services',
      'External map and location services',
      'Containerized application deployment',
    ],
    challenges: [
      {
        title: 'Multi-Tenant Access Control',
        description: 'Designing organization-specific access boundaries while maintaining a shared application architecture.',
      },
      {
        title: 'Dynamic Authorization',
        description: 'Managing users, roles, permissions, tenant status and account restrictions through centralized authentication and authorization logic.',
      },
      {
        title: 'Complex Business Workflows',
        description: 'Connecting transportation requests, marketplace bidding, order management and shipment lifecycle operations.',
      },
      {
        title: 'Web & Mobile Integration',
        description: 'Keeping business logic and API communication consistent across separate web and mobile applications.',
      },
      {
        title: 'Location Tracking',
        description: 'Integrating GPS capabilities into transporter workflows and shipment visibility.',
      },
      {
        title: 'Analytics Architecture',
        description: 'Introducing dedicated analytics services and materialized views to support efficient operational reporting.',
      },
      {
        title: 'Deployment',
        description: 'Containerizing the backend and managing database migrations and application startup during deployment.',
      },
    ],
    techStack: [
      {
        title: 'Web Frontend',
        items: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Redux Toolkit', 'TanStack Query', 'React Router', 'Axios', 'React Hook Form', 'Zod', 'ApexCharts', 'Mapbox GL'],
      },
      {
        title: 'Backend',
        items: ['Python', 'Django', 'Django REST Framework', 'REST API Architecture', 'JWT Authentication', 'Role-Based Access Control'],
      },
      {
        title: 'Mobile Application',
        items: ['React Native', 'Expo', 'TypeScript', 'GPS and Location Services', 'Android APK Build'],
      },
      {
        title: 'Database & Analytics',
        items: ['Relational Database Architecture', 'Database Migrations', 'Materialized Views', 'Analytics Refresh Services'],
      },
      {
        title: 'Infrastructure & Development',
        items: ['Docker', 'Linux', 'Git', 'GitHub', 'Daphne'],
      },
    ],
    mobile: [
      'Cross-platform transporter application',
      'Transporter authentication',
      'Mobile access to transportation workflows',
      'GPS location tracking',
      'Backend REST API integration',
      'Android APK generation',
    ],
    scalability: {
      points: [
        'Modular application design',
        'Separation of frontend and backend',
        'Reusable business services',
        'Tenant-specific access boundaries',
        'Database optimization and efficient analytical workloads',
        'Independent web and mobile clients',
        'Containerized deployment, ready for future horizontal scaling',
      ],
      note: 'The long-term architectural target is to support up to 100,000 concurrent users. This is a design goal, not a benchmarked or achieved capacity.',
    },
    roadmap: [
      'Payment gateway integration',
      'Advanced subscription and billing management',
      'Advanced real-time fleet monitoring',
      'Automated route optimization',
      'Expanded email and SMS notifications',
      'Advanced cloud infrastructure',
      'Distributed caching and background processing',
      'Horizontal scaling and load balancing',
      'Comprehensive logistics intelligence',
    ],
    status:
      'Personal SaaS project under active development. Core platform capabilities are implemented, with further enhancements and production-readiness improvements planned.',
  },
};

const HFF: Project = {
  title: 'Community Health Training & Field Reporting Platform',
  shortName: 'HFF',
  image: hffImage,
  imageAlt: 'Illustration of an offline field reporting form, a training video course, a household registry card and a health icon',
  label: 'Professional Project',
  platforms: ['Web', 'Android'],
  description:
    'Team-built web and Android platform for a health-focused non-profit: a training LMS and programme MIS, plus an offline-first field reporting app with telehealth records, configurable forms, rule-based form unlocking and supervisor dashboards.',
  technologies: ['Django', 'Django REST Framework', 'PostgreSQL', 'Memcached', 'Android (Java)', 'SQLCipher', 'pandas', 'GitLab CI'],
  highlights: [
    'Rule engine that unlocks or blocks follow-up forms for each household',
    'Telehealth pull/push sync APIs and Excel exports',
    'Fixed an N+1 query issue: one page went from 6,146 queries (12–15 s) to 8 (~45 ms)',
    'GitLab CI with linting, dependency audit and automated tests',
  ],
  caseStudy: {
    slug: 'hff',
    meta: [
      { label: 'Industry', value: 'Public health / non-profit programmes' },
      { label: 'Platform', value: 'Web admin portals and native Android app' },
      { label: 'My Role', value: 'Junior Full Stack Developer, mainly backend: Django APIs, admin UI and data imports, with some Android work' },
      { label: 'Team', value: 'Team project at Mahiti Infotech and SocialBytes Technologies' },
      { label: 'Architecture', value: 'Two Django applications and an offline-first Android client' },
    ],
    overview: [
      'The platform supports a health-focused non-profit that trains community health workers and collects data from them in the field. It has three parts: a programme MIS and learning management system for projects, batches, curricula, training content, assessments and attendance; a web Reporting Tool with configurable forms, telehealth records, dashboards and exports; and an Android Reporting app that field users use offline.',
      'I worked in all three repositories as one developer in a multi-person team. My largest share was on the Reporting Tool backend: telehealth sync and exports, a community household registry, a configurable rule engine for forms, and form-setup tooling. On the LMS side I built the batch curriculum view, media preview and curriculum import pipeline, and on Android I made targeted changes.',
    ],
    problem: [
      'Field workers in low-connectivity areas need to record household, school-health and telehealth data offline and sync it reliably later.',
      'Programme staff need to set up forms, skip logic, translations and follow-up rules without code changes for every new requirement.',
      'Supervisors need visibility of the households and targets of the field workers they supervise.',
      'Training teams need to manage multi-batch curricula and large media libraries, and onboard staff for new districts in bulk.',
    ],
    solution:
      'The team built two Django applications on PostgreSQL. The first is an MIS/LMS for projects, batches, curricula, content, assessments and attendance. The second is a Reporting Tool built on the company’s in-house form platform, with dynamic forms, telehealth, dashboards and Excel exports. Both expose REST APIs to mobile clients. The Android Reporting app keeps an encrypted local database and syncs through incremental pull/push endpoints, and the server calculates rules, scores and supervisor dashboards and sends them inside the sync payload so the app can show them offline.',
    responsibilities: [
      'Built the backend for a Community Registry feature: supervisor hierarchy between field workers and coordinators, household targets, coordinator dashboard and household-detail APIs, and registry data in the existing offline sync payload.',
      'Designed and built condition rules end to end (web and Android): an admin UI and server-side engine that block or unlock follow-up forms per household, with multi-form conditions, batch and location scoping, per-option scoring and minimum-score thresholds.',
      'Maintained and extended the telehealth module: configurable batch limits on the pull API, non-destructive re-sync, clear push-failure warnings, rejection of inactive accounts, new patient and visit fields, and extended Excel exports.',
      'Fixed offline-sync defects on both platforms, including a stuck incremental cursor, a crash in a pull endpoint, archived records that never reached devices and missing tele-calling rows.',
      'Configured school-health reporting forms with idempotent, Excel-driven Django management commands that support dry runs and undo, and added a time-picker question type and Hindi translation fixes.',
      'Built the LMS batch curriculum page and in-browser preview of documents, videos (background ffmpeg transcoding) and SCORM packages.',
      'Built an Excel-driven curriculum and content import pipeline with dry runs, audit logs and reports, plus two-way sync between the curriculum template and per-batch training plans.',
      'Added role-scoped batch access, attendance and assessment exports, and bulk onboarding commands for new district rollouts.',
      'Led code-quality work across both Django repositories: refactored complexity hotspots, added characterisation tests and set up GitLab CI with flake8, pip-audit and database-backed test jobs.',
      'Fixed production reliability issues, including an N+1 query problem that took an admin page from 6,146 queries (12–15 s) to 8 queries (~45 ms), a Python 3.12 Decimal thread-safety crash and an ID generator that compared numeric IDs as strings.',
    ],
    modules: [
      {
        title: 'Training & LMS',
        items: [
          'Modules, topics and sessions curriculum',
          'Batches and batch training plans',
          'Content library with video, document and SCORM preview',
          'Assessments, assignments and feedback',
          'Attendance and participant exports',
          'Trainer management',
        ],
      },
      {
        title: 'Programme Management',
        items: [
          'Projects, donors, partners and components',
          'Batch location and staff mapping',
          'Trainee lists and external trainee import',
          'Worker candidate and village review',
          'Survey and activity builder with skip logic',
        ],
      },
      {
        title: 'Field Reporting Forms',
        items: [
          'Text, choice, date, time, image, file and grid questions',
          'Skip logic and inline "Other - specify" fields',
          'Multilingual labels and translations',
          'Response listing, detail and review',
          'Location and timestamp capture on mobile',
        ],
      },
      {
        title: 'Telehealth',
        items: [
          'Patients, visits and incidents',
          'Prescriptions and medicine masters',
          'Referrals and follow-ups',
          'Tele-calling information',
          'Mobile pull/push sync',
          'Excel export workbook',
        ],
      },
      {
        title: 'Community Registry & Rules',
        items: [
          'Household targets per worker',
          'Supervisor linking between workers and coordinators',
          'Coordinator dashboards and household detail',
          'Condition rules to block or show forms',
          'Per-option scoring with minimum-score thresholds',
        ],
      },
      {
        title: 'Administration & Reporting',
        items: [
          'Role and menu permissions',
          'Organisation hierarchy and user location mapping',
          'Chart.js dashboards',
          'Chunked Excel report exports',
          'API documentation via Swagger',
        ],
      },
    ],
    architecture: [
      'Two Django 5.0 projects: a programme MIS/LMS, and a Reporting Tool built on the company’s in-house form platform',
      'Server-rendered admin UIs alongside Django REST Framework JSON APIs for mobile clients',
      'Mobile authentication with JWT in the MIS and token authentication in the Reporting Tool',
      'Offline-first Android client with an encrypted local database and incremental pull/push sync',
      'PostgreSQL storage with form answers as JSON, and Memcached for menu, config and rule caches with explicit invalidation',
      'Imports, exports and materialized-view refreshes run as Django management commands',
      'Jenkins deployments for dev, staging and live, and GitLab CI for lint, security and test stages',
    ],
    challenges: [
      {
        title: 'Reliable Incremental Sync',
        description:
          'Several sync bugs only showed up on devices, such as a cursor the client never advanced and archived rows hidden because bulk updates skip auto-updated timestamps. Each was fixed at the API level, with repair commands for data already affected.',
      },
      {
        title: 'Per-Household Rule Engine',
        description:
          'Rules combine conditions from different forms of the same household, are scoped by batch and location, and can be scored against a threshold. The server re-evaluates and caches them on every sync, and the Android app mirrors the result.',
      },
      {
        title: 'Heavy Training Media in the Browser',
        description:
          'Videos are transcoded to browser-friendly H.264 in the background, and SCORM packages are extracted, their entry page detected and served in a same-origin iframe through dedicated middleware.',
      },
      {
        title: 'Consistent Curriculum Plans',
        description:
          'Signal-driven two-way sync between the curriculum master and per-batch plans uses a guard against recursive updates, paired with idempotent imports and dedupe commands that support dry runs.',
      },
      {
        title: 'Hardening a Large Codebase',
        description:
          'Production-only failures such as a Python 3.12 Decimal thread-safety crash and an N+1 query explosion were traced and fixed, and CI was added with a secret-free settings file generated inside the test container.',
      },
    ],
    techStack: [
      { title: 'Backend', items: ['Python', 'Django 5.0', 'Django REST Framework', 'SimpleJWT', 'django-simple-history', 'django-import-export', 'drf-yasg'] },
      { title: 'Data', items: ['PostgreSQL', 'Memcached', 'pandas', 'openpyxl', 'XlsxWriter'] },
      { title: 'Web Frontend', items: ['Django templates', 'Bootstrap', 'jQuery', 'DataTables', 'Select2', 'Chart.js'] },
      { title: 'Mobile', items: ['Java', 'Android SDK', 'SQLCipher', 'Room', 'Retrofit', 'WorkManager', 'Firebase Crashlytics', 'Google Maps'] },
      { title: 'Media & Documents', items: ['ffmpeg', 'OpenCV', 'xhtml2pdf', 'ReportLab'] },
      { title: 'DevOps & Quality', items: ['GitLab', 'GitLab CI', 'Jenkins', 'flake8', 'pip-audit', 'coverage', 'Apache'] },
    ],
    mobile: [
      'Native Android app in Java for field reporting',
      'SQLCipher-encrypted local database, Room for telehealth and background sync with WorkManager',
      'Role-based home for field workers, staff, school-health workers, telehealth executives and doctors',
      'Dynamic form rendering, linked household forms, registry dashboards and telehealth screens',
      'My part: condition-rule handling on household forms, a Community Registry activity tab, rule scores on the review screen and dashboard fixes',
    ],
    roadmap: [
      'Make the CI lint and security stages blocking and extend test coverage',
      'Move deployment from Jenkins to GitLab CI',
      'Port reporting forms and telehealth prescription grids to the company’s newer form-builder platform',
    ],
    status: 'In active development, with separate dev, staging and live deployments.',
  },
};

const CONVENE: Project = {
  title: 'Convene: Configurable NGO Programme MIS',
  shortName: 'Convene',
  image: conveneImage,
  imageAlt: 'Illustration of a no-code form builder, an offline field app, a report chart and a multi-channel notification',
  label: 'Professional Project',
  platforms: ['Web', 'Android'],
  description:
    'A configurable, self-hostable programme MIS for NGOs with a no-code form builder, offline Android data collection, approval workflows, targets, reports and dashboards. I worked across its Laravel API, React web admin and React Native field app.',
  technologies: ['Laravel', 'PHP', 'React', 'TypeScript', 'React Native (Expo)', 'MySQL / MariaDB', 'SQLite (SQLCipher)', 'Google BigQuery'],
  highlights: [
    'Built the notifications module: in-app, email, push, SMS and WhatsApp',
    'Synthetic load tests: nightly reports went from failing at 1M responses to completing at 2.8M',
    'Published privacy-filtered report data to BigQuery for Looker Studio',
    'Offline-first Android field app with encrypted storage and two-way sync',
  ],
  caseStudy: {
    slug: 'convene',
    meta: [
      { label: 'Industry', value: 'Non-profit / social sector programme monitoring' },
      { label: 'Platform', value: 'Web admin and Android field app' },
      { label: 'My Role', value: 'Junior Full Stack Developer across the API, web admin and Android app' },
      { label: 'Team', value: 'Team project at Mahiti Infotech and SocialBytes Technologies' },
      { label: 'Architecture', value: 'Single-tenant, self-hostable monorepo: REST API, React admin and offline-first React Native app' },
    ],
    overview: [
      'Convene is a configurable management information system (MIS) for NGOs. Each organisation runs its own instance. Admins set up geography, beneficiary types, forms, roles, approval workflows and targets without writing code. Field staff register beneficiaries and collect data offline on an Android app, and managers review, approve and report on the web.',
      'The product replaces a run of one-off MIS builds with one repeatable, configuration-driven package, reusing proven patterns from an earlier in-house platform. I worked on all three apps. My main areas were notifications, logging and audit, analytics publishing, form widgets, beneficiary linkage, the web UI, and performance and load testing.',
    ],
    problem: [
      'NGO MIS projects kept being built from scratch, even though most needs were the same from one organisation to the next.',
      'Beneficiary data sat in spreadsheets, paper registers and donor-specific tools, which led to duplicate records.',
      'It was hard to trace which beneficiary received which activity across themes and locations.',
      'Field teams in low-connectivity areas needed offline capture with photos, GPS and regional languages.',
      'Periodic reporting and target-vs-achievement tracking were slow and manual.',
      'Client hosting varied, from full servers to shared hosting with no root access.',
    ],
    solution:
      'A single monorepo holds a Laravel REST API, a React/TypeScript web admin and an Expo/React Native Android field app, deployed as one independent instance per organisation on Docker or on shared hosting. Almost everything is configuration: geography levels, beneficiary and facility types, master lists, roles with location-scoped access, JSON-schema forms built in a no-code builder, workflows, indicators and targets, languages and alert rules. The Android app keeps an encrypted local database and syncs with the server, and nightly report snapshots feed exports, dashboards and an optional BigQuery copy for Looker Studio.',
    responsibilities: [
      'Designed and built the Notifications module end to end: a module-event-rule catalog, alert rules with role, location and chosen-audience recipients, translatable templates, a delivery log, an in-app inbox on web and mobile, and Firebase push notifications.',
      'Built per-instance delivery settings for email (SMTP/Brevo and SendGrid, with a test send before saving), SMS gateways using DLT template IDs, and WhatsApp templates in each reader’s language.',
      'Added scheduled announcements, reminders for recurring forms still owed before a period closes, daily activity and case-status summaries, and system health alerts.',
      'Built the analytics pipeline for Looker Studio: it copies cleaned nightly report tables into a BigQuery dataset per instance, leaves out sensitive fields and embeds reports for selected roles.',
      'Built load-testing tooling (synthetic data generator, per-endpoint profiler, concurrency driver) and fixed the bottlenecks it found with chunked report builds, background refreshes, gzip-compressed JSON, new indexes and per-request authorization caching. On synthetic data, the nightly report job went from failing at 1 million form responses to completing at 2.8 million.',
      'Built logging and audit features: diagnostic logs with request IDs, app, report and import log screens with CSV export, an audit trail of access changes and a single log-retention window.',
      'Extended the form engine with skip logic, inline questions, grids and date-time, month-year and address widgets, plus mobile renderers for repeat groups, government ID and beneficiary lookup.',
      'Co-built beneficiary linkage for groups, households and facilities, covering type rules, membership management on web and mobile, offline sync of links and linkage columns in exports.',
      'Worked on the Android app: QR-based instance setup, Expo SDK upgrades, smaller release builds, batched sync pushes that respect rate limits, and a reconcile check for records that never reached the server.',
      'Reworked much of the web admin UI: a new sign-in page, collapsible sidebar, shared styles and motion, code-split pages, phone layouts and a guided first-run setup.',
    ],
    modules: [
      {
        title: 'Setup & Master Data',
        items: [
          'Geography levels and location hierarchy',
          'Beneficiary and facility types',
          'Master lookup lists, themes and donors',
          'JSON bulk setup with sector templates',
          'Guided first-run setup',
          'Languages and translatable UI labels',
        ],
      },
      {
        title: 'Users & Access',
        items: [
          'Grant model: user, role and location scope',
          'Menu and field-app permissions per role',
          'Location-scoped row filtering',
          'Separate web and mobile tokens',
          'Audit trail of access changes',
        ],
      },
      {
        title: 'Beneficiaries & Groups',
        items: [
          'Registration with duplicate flags',
          'Consent capture, evidence and withdrawal',
          'Households, groups and facility linkage',
          'Sensitive-data masking by role',
        ],
      },
      {
        title: 'Form Builder & Data Collection',
        items: [
          '22 widget types, including repeat groups and grids',
          'Skip logic, auto-calculate and auto-populate',
          'Lookups against beneficiaries, locations and other forms',
          'Periodicity windows for recurring forms',
          'Per-language form translations',
        ],
      },
      {
        title: 'Programmes, Workflow & Targets',
        items: [
          'Programmes, projects and activities',
          'Configurable approval workflows',
          'Indicators and target-vs-achievement',
          'Target approval flow',
        ],
      },
      {
        title: 'Reports & Analytics',
        items: [
          'Nightly report snapshot tables',
          'CSV, Excel and PDF exports',
          'Role-based dashboards and KPI tiles',
          'Configurable insight boards',
          'Looker Studio via BigQuery',
        ],
      },
      {
        title: 'Notifications & Operations',
        items: [
          'Alert rules and templates',
          'In-app, email, push, SMS and WhatsApp delivery',
          'Scheduled announcements and reminders',
          'App, report and import logs',
          'Error and support tickets',
        ],
      },
    ],
    architecture: [
      'Monorepo with a Laravel 12 API, a React 19 and Vite web admin, an Expo/React Native Android app and shared TypeScript packages for the form engine and types',
      'Single-tenant and self-hostable: one instance per organisation, deployed with Docker Compose or on shared hosting',
      'Versioned REST API with tokens bound to a channel, so a web token cannot be used from the app',
      'Two-layer authorization: a permission evaluator for features and menus, and a global scope that filters rows by allowed geography',
      'Forms stored as JSON schema, with answers keyed by stable question IDs so late offline submissions still map correctly',
      'Database-backed queue and scheduler for report snapshots, notifications, announcements and log pruning',
      'Reports read nightly snapshot tables rather than live tables, with an optional outbound-only copy to BigQuery',
      'GitLab CI for tests, static analysis, dependency audits and web/mobile form-engine parity; Jenkins deploys the dev branch',
    ],
    challenges: [
      {
        title: 'Offline Sync That Never Loses Data Quietly',
        description:
          'Field devices work offline for long periods, so sync has to survive retries, rate limits and Android stopping the app. I added batched pushes with back-off and a reconcile step that finds records the device believes are synced but the server never received.',
      },
      {
        title: 'Multi-Channel, Multilingual Alerts',
        description:
          'One rule engine reaches people in-app, by email, push, SMS and WhatsApp in their own language. SMS must match registered DLT templates, WhatsApp needs approved templates, and every delivery outcome is logged.',
      },
      {
        title: 'Scaling Reports and Sync',
        description:
          'Load tests on synthetic data of up to about 3.3 million form responses exposed oversized SQL inserts, memory blow-ups in the nightly job, repeated authorization queries and very large first-sync payloads, fixed with chunking, background jobs, indexes, memoisation and compression.',
      },
      {
        title: 'Privacy-Safe Analytics Export',
        description:
          'Looker Studio needed report data without opening the database to the internet. The pipeline pushes cleaned tables to BigQuery outbound only and leaves out sensitive answers, photos, IDs and consent evidence.',
      },
      {
        title: 'One Form Schema, Two Renderers',
        description:
          'The no-code builder’s JSON schema is rendered and validated by both the web admin and the mobile app. I added grid, inline and repeat-group behaviour on both sides, and a CI parity check keeps the engines in step.',
      },
    ],
    techStack: [
      { title: 'Backend', items: ['PHP 8.2', 'Laravel 12', 'Laravel Sanctum', 'Filament', 'Laravel Excel', 'DomPDF', 'MariaDB / MySQL'] },
      { title: 'Web', items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query / Table', 'React Hook Form', 'Zod', 'ECharts', 'Recharts'] },
      { title: 'Mobile', items: ['React Native', 'Expo', 'expo-sqlite with SQLCipher', 'Redux Toolkit', 'Zustand', 'NativeWind', 'i18next', 'Firebase Messaging & Crashlytics'] },
      { title: 'Data & Integrations', items: ['Google BigQuery', 'Looker Studio', 'Firebase Cloud Messaging', 'SMTP/Brevo and SendGrid', 'SMS gateways', 'WhatsApp Cloud API', 'Google Translate API'] },
      { title: 'DevOps & Testing', items: ['Docker Compose', 'Nginx', 'GitLab CI', 'Jenkins', 'PHPUnit', 'PHPStan', 'Vitest', 'Jest', 'Load-test scripts'] },
    ],
    mobile: [
      'Expo/React Native field app for Android, distributed as an APK',
      'Offline-first, with an encrypted SQLite database and client-generated record IDs',
      'Sync engine with a pending-operation queue, batched pushes, conflict handling and a reconcile check',
      'QR-code instance setup, so one APK can connect to any organisation’s server',
      'Photo, GPS and consent-evidence capture, with forms and labels translated from the server',
      'Push notifications and an in-app inbox; the previous user’s data is cleared on shared phones',
    ],
    roadmap: [
      'Budget vs expenditure tracking',
      'An assistant for administrators, in progress on a separate branch',
    ],
    status: 'In active development, with separate internal, trial and live release branches.',
  },
};

const RAAHI: Project = {
  title: 'Raahi: Eye-Health Programme Platform for Truck Drivers',
  shortName: 'Raahi',
  image: raahiImage,
  imageAlt: 'Illustration of an eye chart, a programme dashboard, an SMS update and a truck on the road',
  label: 'Professional Project',
  platforms: ['Web', 'Android'],
  description:
    'Django platform for a national eye-health programme for truck drivers in India: Android field-screening sync, spectacle orders and delivery, multilingual SMS, approval workflows and donor dashboards on PostgreSQL. I worked mainly on reporting accuracy and integrations.',
  technologies: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'Materialized Views', 'pandas', 'Jenkins'],
  highlights: [
    'Patient Summary report sped up from about 100 s to 0.1 s',
    'Dashboards and reports defined as metadata over PostgreSQL materialized views',
    'Dashboard and report totals reconciled across camps, centres and donors',
    'SMS gateway that falls back across vendors and tracks delivery reports',
  ],
  caseStudy: {
    slug: 'raahi',
    meta: [
      { label: 'Industry', value: 'Healthcare / non-profit (eye health)' },
      { label: 'Platform', value: 'Web application and REST API for an Android field app' },
      { label: 'My Role', value: 'Junior Full Stack Developer: backend, reporting and integrations' },
      { label: 'Team', value: 'Team project at Mahiti Infotech and SocialBytes Technologies' },
      { label: 'Architecture', value: 'Django monolith with a sync API on PostgreSQL, using materialized views for reporting' },
    ],
    overview: [
      'Raahi is the web and API platform behind a national eye-health programme for long-distance truck drivers in India, run by a non-profit with partner hospitals and corporate donors. Field teams use an Android app to register and screen drivers at eye camps and vision centres, and that data syncs to this backend. The web application covers camp planning, spectacle orders and delivery, SMS updates to drivers, telephone follow-up, monthly progress report approvals, and dashboards and reports for programme staff and donors.',
      'The team has built the product since 2023. I joined later and worked mostly on the reporting layer: making dashboard and report numbers agree, attributing work correctly to donors, freezing a signed-off reporting period and speeding up the heaviest report. I also improved the reliability of SMS delivery and the mobile sync API.',
    ],
    problem: [
      'Field teams record screening data offline at camps and vision centres, and it often syncs late, so the server has to accept it reliably.',
      'Partners, vendors, telecallers, coordinators, donors and administrators each need their own views, permissions and approval steps.',
      'Each prescription has to become a vendor order and then a delivery, with drivers kept informed by SMS in several Indian languages.',
      'Donors and programme staff need dashboards and reports that agree with each other across camps, centres, donors and date ranges.',
      'Signed-off reporting periods need to stay fixed while data corrections keep arriving.',
    ],
    solution:
      'The platform is a single Django project. Its REST API lets the Android app download master data, pull incremental changes and push batches of offline records keyed by client-generated IDs. Server-rendered pages cover camps, drivers, screening, spectacle inventory and delivery, telecalling and the monthly progress report approval chain. Dashboards and reports are stored as metadata, with each chart or report holding its SQL and filter placeholders, and a generic engine applies the user’s role and filters to queries over nightly-refreshed PostgreSQL materialized views.',
    responsibilities: [
      'Changed how screenings are attributed to camps, vision centres and donors across dashboard cards, charts and the Camp, Static Centre and Patient Summary reports, so the reports reconcile without phantom rows or double counts.',
      'Wrote a date-based donor attribution rule as a PostgreSQL function to handle a donor programme moving from one phase to the next, used by chart and report SQL.',
      'Built a freeze for a donor’s signed-off reporting period using snapshot tables and views over renamed materialized views, then redesigned it to deploy without blocking the live database.',
      'Moved the Patient Summary report onto an indexed materialized view refreshed nightly, taking it from about 100 s to 0.1 s (measured during development), and made reports load data only when the user searches.',
      'Shipped report SQL, chart SQL and materialized-view changes as idempotent, reversible Django migrations so every environment picks them up on deploy.',
      'Wrote reconciliation commands that check report totals against each other and against the database.',
      'Added an SMS gateway with an ordered list of fallback vendors, delivery-report handling, stale-message skipping, masked API keys in stored errors and a test-send command.',
      'Fixed the mobile push-sync API so one malformed record no longer rolls back a whole batch, and added role-based visibility rules to the Patient Summary.',
    ],
    modules: [
      {
        title: 'Field Sync API (Android)',
        items: [
          'App login and OTP consent verification',
          'Master-data download',
          'Incremental pull using per-entity sync timestamps',
          'Batch push of driver, screening and prescription records',
          'App version and release notes endpoint',
          'Unique-ID validation against issued QR-code ranges',
        ],
      },
      {
        title: 'Camps, Centres & Master Data',
        items: [
          'Camp scheduling with location, partner, donor and coordinator',
          'Static and mobile vision centres',
          'Zone, state and district masters',
          'Partner, donor, vendor and user linkages',
          'Role-based menus and login routing',
        ],
      },
      {
        title: 'Driver Records & Screening',
        items: [
          'Driver registration with QR-code unique IDs',
          'Health and socio-economic screening',
          'Visual acuity and glass prescription',
          'Family member details',
        ],
      },
      {
        title: 'Spectacle Supply Chain',
        items: [
          'Order requests with an approval workflow',
          'Delivery, damage and invoice records',
          'Custom-made spectacle orders',
          'PDF and Excel order exports',
          'Glasses pending, ready and delivered lists',
        ],
      },
      {
        title: 'Communication & Follow-Up',
        items: [
          'Multilingual SMS for OTP, registration, pickup reminders and delivery',
          'Queued SMS job and delivery reports',
          'Telecalling questionnaires on satisfaction and referrals',
          'Batched email queue with retry',
        ],
      },
      {
        title: 'Monthly Reports & Data Control',
        items: [
          'Monthly progress report generation',
          'Multi-level approval chain with remarks',
          'Email notifications at each step',
          'Data freeze holding late-synced records until approved',
        ],
      },
      {
        title: 'Dashboards & Reports',
        items: [
          'Metadata-driven charts and reports',
          'KPI cards, trend charts and an India map',
          'Camp, Static Centre and Patient Summary reports',
          'Chunked Excel export with export tracking',
        ],
      },
    ],
    architecture: [
      'One Django project with apps for master data and mobile API, operations, reports, dashboards and email',
      'Server-rendered Django templates for the web UI, and Django REST Framework views for the Android sync API',
      'PostgreSQL for transactional data plus materialized views for dashboards and reports, refreshed nightly in dependency order',
      'Chart and report definitions stored as rows, with generic views that substitute role- and filter-based placeholders',
      'Scheduled Django management commands for SMS, delivery reports, reminders, email and report generation, each logging its status',
      'Jenkins pipeline that deploys dev, staging and live branches and runs migrations',
    ],
    challenges: [
      {
        title: 'Making Every Report Count the Same Way',
        description:
          'Reports counted per driver, per screening or per camp, and drivers registered in one place but screened elsewhere produced phantom rows and mismatched totals. The fix attributes each screening to where it happened, with the trade-offs documented.',
      },
      {
        title: 'Freezing a Period Without Blocking the Database',
        description:
          'The first freeze rebuilt materialized views under an exclusive lock and stalled the app. Its replacement snapshots the frozen rows, renames the live views and puts a combining view in front, so it deploys with only a brief lock.',
      },
      {
        title: 'Shipping Database Logic Through Code',
        description:
          'Report SQL lived in database rows and views had been changed by hand. These changes became idempotent, reversible migrations that rewrite the stored SQL and rebuild dependent views in order.',
      },
      {
        title: 'Batch Sync That Tolerates Bad Records',
        description: 'An offline push was saved in one transaction, so a single malformed record rolled back the whole batch. Now only the bad record is flagged and skipped.',
      },
      {
        title: 'Unreliable SMS Vendor Replies',
        description:
          'One vendor returns success codes even for errors. The gateway now parses those replies, falls back to the next vendor and stops resending stale queued messages.',
      },
    ],
    techStack: [
      { title: 'Backend', items: ['Python', 'Django 4.2', 'Django REST Framework', 'django-import-export'] },
      { title: 'Database', items: ['PostgreSQL', 'Materialized views', 'SQL functions', 'SQLAlchemy'] },
      { title: 'Reporting & Documents', items: ['pandas', 'openpyxl', 'XlsxWriter', 'WeasyPrint', 'ReportLab', 'QR codes'] },
      { title: 'Frontend', items: ['Django templates', 'Bootstrap', 'jQuery', 'DataTables', 'Select2', 'Chart.js', 'Highcharts Maps'] },
      { title: 'Integrations', items: ['SendGrid and SMTP email', 'HTTP SMS gateways', 'External MIS sync endpoint'] },
      { title: 'DevOps', items: ['Jenkins', 'Apache', 'Scheduled management commands'] },
    ],
    mobile: [
      'REST endpoints for the Android field app: login, OTP consent, master data and release notes',
      'Pull sync returns only records changed since the last sync, scoped to the user and limited per batch',
      'Push sync accepts batches of offline records keyed by client IDs and returns a status per record',
      'The Android app itself is maintained separately; my mobile work was on the sync API and SMS OTP delivery',
    ],
    status: 'Actively maintained, with changes promoted through dev and staging to a live environment.',
  },
};

// Display order.
export const PROJECTS: Project[] = [ATOS, CONVENE, GTMS, HFF, RAAHI];
