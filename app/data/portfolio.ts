import { BioSection, Project } from '@/app/types/portfolio'

export const bioData: BioSection = {
  name: 'Zach Hull',
  title: 'Senior Software Engineer',
  bio: 'Full-stack engineer with 9+ years of experience building scalable web and mobile applications across diverse industries—real estate, healthcare, insurance, and automotive. Proficient in modern frontend frameworks (React, Next.js, Flutter) and backend services (Node.js, Go, GraphQL). Proven track record leading agile teams, designing distributed systems, and delivering production tools serving 200K+ users.',
  socialLinks: [
    {
      platform: 'github',
      url: 'https://github.com',
      label: 'GitHub'
    },
    {
      platform: 'linkedin',
      url: 'https://www.linkedin.com/in/zach-hull-a391a390/',
      label: 'LinkedIn'
    }
  ]
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Marketing Profile Manager',
    company: 'Keller Williams',
    shortDescription: 'Multi-tenant marketing customization platform serving almost 200K real estate agents',
    fullDescription: 'A production-level service enabling almost 200K real estate agents to customize marketing materials and campaigns. Serves as a core dependency for 8+ downstream services, managing agent profiles, preferences, and marketing asset customization with high availability and performance.',
    tags: ['React', 'Go', 'GCP', 'MySQL', 'Pub/Sub', 'Team Leadership', 'System Design'],
    slug: 'marketing-profile-manager'
  },
  {
    id: '2',
    title: 'Portfolio & Collections Service',
    company: 'Keller Williams',
    shortDescription: 'Personalization engine for managing saved searches and collections of listings curated by agents and users',
    fullDescription: 'A service handling agent and user saved-searches and collections of listings. Improved user engagement by enabling efficient organization and management of property interests across the real estate ecosystem.',
    tags: ['React', 'Flutter', 'NextJS', 'GraphQL', 'MongoDB', 'GCP', 'Pub/Sub'],
    slug: 'portfolio-service'
  },
  {
    id: '3',
    title: 'Communication & Notification Service',
    company: 'Keller Williams',
    shortDescription: 'Compliance-aware multi-channel notification management system',
    fullDescription: 'Manages user preferences for push notifications, email, and SMS communications. Then, tying into enterprise dataviews to decide who should receive which updates, we accumulated the necessary data via a GCP Dataflow pipeline to send notifications. Designed to enable targeted outreach while maintaining compliance with communication regulations, improving agent efficiency and user engagement.',
    tags: ['NextJS', 'GraphQL', 'GCP', 'MongoDB', 'Pub/Sub', 'Python', "DataFlow"],
    slug: 'communication-service'
  },
  {
    id: '4',
    title: 'Consent & Compliance Service',
    company: 'Keller Williams',
    shortDescription: 'Legal compliance framework for multi-channel agent-client interactions',
    fullDescription: 'Specialized service that mitigates legal risks in agent-client interactions across calls, texts, and emails. Implements consent tracking and audit trails to ensure regulatory adherence in real estate transactions.',
    tags: ['NextJS', 'GraphQL', 'GCP', 'MongoDB', "Data Modeling"],
    slug: 'consent-service'
  },
  {
    id: '5',
    title: 'Medicare Recommendation Service',
    company: 'MVP Healthcare',
    shortDescription: 'Medicare benefits recommendation engine for healthcare decision support',
    fullDescription: 'Developed for MVP Healthcare, this service provides personalized Medicare plan recommendations leveraging healthcare data analysis. Built with modern full-stack technologies and cloud backends to process complex healthcare data and generate tailored recommendations.',
    tags: ['React', 'Azure Functions', 'Azure', "Data Modeling", "Design Systems"],
    slug: 'medicare-recommendation-tool'
  },
  {
    id: '6',
    title: 'Insurance Claims Management System',
    company: 'Liberty Mutual',
    shortDescription: 'Comprehensive claims management platform for insurance providers',
    fullDescription: 'Designed and implemented the administrative side of a claims management system for insurance providers, streamlining the claims process from submission to review to resolution. The system integrates with various data sources and provides real-time updates to users, improving efficiency and customer satisfaction.',
    tags: ['Angular', 'Node.js', 'AWS', "Data Modeling", "Design Systems"],
    slug: 'claims-management-system'
  },
  {
    id: '7',
    title: 'NGiSCAAN',
    company: 'Allison Transmission',
    shortDescription: 'Automotive physics emulator frontend and backend system for Allison Transmission',
    fullDescription: 'Built an Angular (v7) frontend for an automotive physics emulator in collaboration with an agile team. Expanded the C#/.NET Core codebase by creating endpoints, models, services, and business rules. Leveraged Entity Framework to implement code-first database models and manage schema migrations, enabling engineers to simulate and validate transmission physics.',
    tags: ['Angular', 'C#', '.NET Core', 'Entity Framework', 'SQL'],
    slug: 'ngiscaan'
  },
  
]
