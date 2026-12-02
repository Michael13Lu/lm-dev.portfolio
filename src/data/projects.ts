import type { Project } from "@/types";

const GITHUB = "https://github.com/Michael13Lu";

/**
 * Professional work is described in general terms: the code belongs to employers
 * and is under NDA. Open-source projects link to their public GitHub repositories.
 */
export const projects: Project[] = [
  // ── Professional work ────────────────────────────────────────────────
  {
    id: "dynamics-crm-customisation",
    kind: "professional",
    title: "Dynamics 365 CRM Customisation & Integrations",
    description:
      "Customisation of Microsoft Dynamics CRM for enterprise customers — server-side plugins, workflows, form logic, data integrations, and operational reports.",
    longDescription:
      "Several years as a CRM developer at Microsoft Dynamics partners, delivering customisations for enterprise customers. Business rules were implemented as C# plugins and custom workflow activities, with JavaScript form logic on the client side. Data moved between CRM and surrounding systems through SSIS integration packages, and SSRS reports gave teams the operational views they needed. The work covered the full cycle: requirements with the customer, development, testing, and deployment between environments.",
    tags: ["Dynamics 365 CRM", "C# Plugins", "Workflows", "JavaScript", "SSIS", "SSRS", "SQL Server"],
    category: "crm",
    featured: true,
  },
  {
    id: "enterprise-workflow-system",
    kind: "professional",
    title: "Enterprise Workflow & Operations Platform",
    description:
      "An internal platform replacing fragmented coordination across departments — structured workflows, task ownership, and audit trails in one system.",
    longDescription:
      "The organisation was managing operations across several departments using spreadsheets, email chains, and disconnected tools: tasks fell through the cracks and management had little visibility. The platform, built with Angular and ASP.NET Core, centralised this: structured workflow management, department-level task tracking, role-based visibility per team, and an audit trail on every action. Admins configure workflows and user permissions without touching code. JWT authentication and a layered RBAC model ensure each user sees only what they should.",
    tags: ["Angular", "ASP.NET Core", "C#", "SQL Server", "JWT", "RBAC", "Entity Framework"],
    category: "internal-tool",
    featured: true,
    results: [
      "Replaced manual cross-department coordination with a structured, auditable system",
      "Role-based visibility reduced data exposure and improved team focus",
      "Admin panel lets non-technical staff configure workflows independently",
    ],
  },
  {
    id: "admin-operations-system",
    kind: "professional",
    title: "Back-Office Management System",
    description:
      "A centralised admin interface for managing users, records, roles, and operational data — built for an operations team handling high daily volume.",
    longDescription:
      "The operations team relied on direct database access and manual exports to manage business records, which caused errors, access risks, and slow turnaround. The back-office system, built with Angular Material and an ASP.NET Core API, gave the team a proper interface: user management with role assignments, entity-level CRUD with advanced filtering and pagination, bulk operations, data export, and activity logging. Every action is logged and attributable to a specific user.",
    tags: ["Angular", "Angular Material", "ASP.NET Core", "C#", "SQL Server", "REST API", "TypeScript"],
    category: "internal-tool",
    results: [
      "Removed direct database access — all operations go through a controlled interface",
      "Advanced filtering and pagination shortened lookups in high-volume record management",
      "Export and reporting features replaced manual data extraction",
    ],
  },
  {
    id: "business-dashboard-platform",
    kind: "professional",
    title: "Multi-Role Business Dashboard",
    description:
      "An operational data platform giving each user role a tailored view of the KPIs and records relevant to their function.",
    longDescription:
      "Data lived in SQL Server but there was no usable way to surface it. Executives needed KPI summaries, operations staff needed filterable record grids, and managers needed trends with export. The dashboard connects Angular to an ASP.NET Core API layer backed by SQL Server; each role gets a view based on its permissions, with filterable grids, trend charts, and CSV export.",
    tags: ["Angular", "ASP.NET Core", "SQL Server", "REST API", "TypeScript", "Reporting"],
    category: "dashboard",
    results: [
      "Each role has a purpose-built data view instead of generic reports",
      "Exportable reports replaced manual data requests to the development team",
    ],
  },
  {
    id: "rbac-access-platform",
    kind: "professional",
    title: "Granular Access Control Module",
    description:
      "A reusable role and permission module used as a foundation layer for multi-user internal platforms — granular, auditable, configurable without code changes.",
    longDescription:
      "A reusable RBAC module built on ASP.NET Core Identity, JWT tokens, and custom authorization middleware. It supports multiple roles, resource-level permissions, and department- or unit-scoped access rules. An admin interface lets authorised staff manage users and their access rights directly, without developer involvement for routine changes.",
    tags: ["ASP.NET Core", "C#", "JWT", "RBAC", "Authorization Middleware", "Angular"],
    category: "web-app",
    results: [
      "Permissions per resource type and action — read, write, approve, export",
      "Admin-managed permissions removed the developer bottleneck for routine access changes",
    ],
  },
  {
    id: "automation-ai-business-tools",
    kind: "professional",
    title: "Workflow Automation & AI Integration",
    description:
      "Automation of recurring manual processes and AI-assisted tools inside operational workflows — fewer repetitive steps, faster decisions.",
    longDescription:
      "Recurring data processing, data sync between internal and external systems, and scheduled reporting were moved to ASP.NET Core background jobs and REST integrations. LLM-based assistants for document summarisation and structured data extraction were embedded inside the existing internal platform, under the same access control. The focus was on measurable reduction of manual steps, not AI for its own sake.",
    tags: ["ASP.NET Core", "C#", "REST APIs", "LLM Integration", "Background Jobs", "SQL Server"],
    category: "ai",
    results: [
      "Automated data sync replaced daily manual transfer between systems",
      "Scheduled reporting replaced manual exports",
    ],
  },

  // ── Open source (public on GitHub) ───────────────────────────────────
  {
    id: "smart-crm",
    kind: "open-source",
    title: "Smart CRM — SaaS CRM Demo",
    description:
      "A full-stack CRM for small businesses: leads, a Kanban deal pipeline, tasks, and a live dashboard, with role-based access and a REST API ready for automation.",
    longDescription:
      "Contacts and leads with status tracking, a drag-and-drop deal pipeline, tasks linked to leads and deals, and a dashboard with pipeline metrics and an activity feed. The backend follows Clean Architecture on ASP.NET Core 9 with EF Core and PostgreSQL; authentication uses ASP.NET Identity with JWT role claims, so the same API serves the UI and external automation tools. Deployed with Vercel and Railway via CI/CD from GitHub, with seeded demo data.",
    tags: ["Next.js", "TypeScript", "ASP.NET Core 9", "PostgreSQL", "JWT", "Clean Architecture"],
    category: "crm",
    featured: true,
    liveUrl: "https://frontend-peach-mu-96.vercel.app",
    githubUrl: `${GITHUB}/smart-crm`,
  },
  {
    id: "simple-shop",
    kind: "open-source",
    title: "SimpleShop — Store & Admin Panel",
    description:
      "An e-commerce starter with two Angular front ends — a customer storefront and an admin panel — on a shared C# backend API.",
    tags: ["Angular", "TypeScript", "C#", ".NET", "SCSS"],
    category: "web-app",
    githubUrl: `${GITHUB}/SimpleShop`,
  },
  {
    id: "caloria",
    kind: "open-source",
    title: "Caloria — Calorie Tracking App",
    description:
      "A mobile calorie and nutrition tracker built with React Native and Expo, backed by Supabase (PostgreSQL, auth, storage).",
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL"],
    category: "mobile-app",
    githubUrl: `${GITHUB}/Caloria`,
  },
  {
    id: "dualsubs",
    kind: "open-source",
    title: "DualSubs — Chrome Extension",
    description:
      "Real-time dual subtitles for YouTube and Udemy: the original line on top, a translation below, with caching and a choice of MyMemory, Google Translate, or OpenAI.",
    tags: ["TypeScript", "Chrome Extension MV3", "OpenAI API", "Google Translate"],
    category: "browser-extension",
    githubUrl: `${GITHUB}/DualSubs`,
  },
  {
    id: "fitness-trainer",
    kind: "open-source",
    title: "AI Fitness Trainer",
    description:
      "An AI fitness and nutrition coach in Python: chat guidance, a workout diary, voice input, image analysis, and Google Calendar integration.",
    tags: ["Python", "Streamlit", "LangChain", "Groq", "SQLite", "Google Calendar API"],
    category: "ai",
    githubUrl: `${GITHUB}/fitness-trainer`,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const professionalProjects = projects.filter((p) => p.kind === "professional");
export const openSourceProjects = projects.filter((p) => p.kind === "open-source");

export function categoryLabel(category: string) {
  return category.replaceAll("-", " ");
}
