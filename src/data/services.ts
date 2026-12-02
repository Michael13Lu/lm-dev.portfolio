import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "saas-web-apps",
    icon: "Rocket",
    title: "SaaS & Web Applications",
    description:
      "From idea to a deployed product: a modern front end, a solid API, a database, authentication, and roles — built to grow with your users.",
    highlights: [
      "MVPs and full products with Next.js, Angular, or React",
      "ASP.NET Core or Node.js APIs with PostgreSQL or SQL Server",
      "Authentication, roles, and multi-user permissions",
      "Dashboards, admin panels, and reporting",
      "Deployment with CI/CD on AWS, Vercel, or Railway",
    ],
  },
  {
    id: "mobile-apps",
    icon: "Smartphone",
    title: "Mobile Apps",
    description:
      "Cross-platform iOS and Android apps with React Native and Expo, sharing a backend with your web product.",
    highlights: [
      "React Native + Expo, one codebase for iOS and Android",
      "Supabase or a custom API backend",
      "Auth, data sync, and offline-friendly storage",
      "Shared business logic and API with the web app",
    ],
  },
  {
    id: "internal-systems",
    icon: "LayoutDashboard",
    title: "Internal Systems & Dashboards",
    description:
      "Back-office platforms, admin panels, and KPI dashboards built around how your team actually works — not a generic template.",
    highlights: [
      "Multi-role admin panels with tailored views per user type",
      "Role and permission-based access control (JWT, RBAC) with activity logging",
      "Filterable data grids with export to CSV/Excel",
      "KPI dashboards and trend charts per organizational role",
      "Configurable workflows for business-specific processes",
    ],
  },
  {
    id: "api-backend",
    icon: "Plug",
    title: "APIs, Integrations & Cloud",
    description:
      "Structured APIs and integrations that connect your systems, deployed to the cloud with a repeatable pipeline.",
    highlights: [
      "RESTful API design with DTOs and layered architecture",
      "Third-party system integrations and data sync",
      "Background jobs, scheduled tasks, and event handling",
      "Entity Framework with SQL Server or PostgreSQL",
      "Deployment to AWS, Vercel, or Railway with CI/CD",
    ],
  },
  {
    id: "automation-ai",
    icon: "Zap",
    title: "Automation & AI Features",
    description:
      "Automation of repetitive processes and practical AI features inside your product — fewer manual steps, not technology demos.",
    highlights: [
      "Automated approval, sync, and reporting workflows",
      "LLM integration for summarisation and data extraction",
      "AI assistants that respect your access control model",
      "Scheduled jobs and notifications",
    ],
  },
  {
    id: "dynamics-crm",
    icon: "Users",
    title: "CRM Systems",
    description:
      "A custom CRM built around your sales process, or the CRM you already use — HubSpot, Salesforce, Zoho, Dynamics 365, or another — connected to the rest of your business.",
    highlights: [
      "Custom CRM: leads, deal pipeline, tasks, roles, and dashboards",
      "API integrations between your CRM and your website, product, and other tools",
      "Data migration from spreadsheets or an old CRM",
      "Microsoft Dynamics 365 in depth: C# plugins, workflows, form logic",
      "Reports and automated data flows",
    ],
  },
];
