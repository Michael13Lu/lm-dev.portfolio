import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "dynamics-crm",
    icon: "Users",
    title: "Dynamics 365 CRM Customisation & Integration",
    description:
      "Microsoft Dynamics 365 / Dynamics CRM development — business logic in plugins and workflows, integrations with your other systems, and the reports your teams need.",
    highlights: [
      "C# plugins and custom workflow activities",
      "JavaScript form logic, ribbon and UI customisation",
      "SSIS packages for data migration and integrations",
      "SSRS and operational reports",
      "Requirements, development, and deployment between environments",
    ],
  },
  {
    id: "internal-systems",
    icon: "LayoutDashboard",
    title: "Internal Business Systems & Admin Panels",
    description:
      "Custom back-office platforms that give your team full control over business data, users, and operations — built to your exact process, not a generic template.",
    highlights: [
      "Multi-role admin panels with tailored views per user type",
      "Entity management with filtering, pagination, and bulk actions",
      "Role and permission-based access control (JWT, RBAC) with activity logging",
      "Configurable workflows for business-specific processes",
      "Designed for daily use by operations teams, not just IT",
    ],
  },
  {
    id: "dashboards",
    icon: "BarChart3",
    title: "Dashboards & Business Reporting",
    description:
      "Operational dashboards and reporting tools that surface the data your teams actually need — filtered by role, exportable, and connected directly to your live business data.",
    highlights: [
      "KPI dashboards tailored per organizational role",
      "Filterable, sortable data grids with export to CSV/Excel",
      "Trend charts, summaries, and drill-down views",
      "Real-time or scheduled data refresh via REST API",
      "Role-based data visibility — each user sees their slice",
    ],
  },
  {
    id: "api-backend",
    icon: "Plug",
    title: "APIs, Backend & Cloud Deployment",
    description:
      "Structured APIs and backend services with ASP.NET Core or Node.js, on SQL Server or PostgreSQL — deployed to AWS or another cloud with a repeatable pipeline.",
    highlights: [
      "RESTful API design with DTOs and layered architecture",
      "Third-party system integrations and data sync",
      "Background jobs, scheduled tasks, and event handling",
      "Entity Framework with SQL Server or PostgreSQL",
      "Deployment to AWS, Vercel, or Railway with CI/CD",
    ],
  },
  {
    id: "automation",
    icon: "Zap",
    title: "Business Process Automation",
    description:
      "Automation of repetitive, manual business processes — so your team spends time on decisions, not data entry. Approval flows, registration pipelines, assignment logic, and more.",
    highlights: [
      "Automated approval and escalation workflows",
      "Data processing pipelines between internal and external systems",
      "Scheduled reporting and notification jobs",
      "Assignment logic and routing rules based on business criteria",
      "Reduction of manual steps in recurring operational tasks",
    ],
  },
  {
    id: "ai-tools",
    icon: "Brain",
    title: "AI-Assisted Internal Tools",
    description:
      "Practical AI integration inside your existing business systems — focused on reducing manual knowledge work, not technology demonstrations. Internal assistants, document processing, and workflow support.",
    highlights: [
      "LLM integration for document summarization and extraction",
      "AI-assisted triage and routing in operational workflows",
      "Internal assistants that work within your access control model",
      "Structured data extraction from unstructured inputs",
      "AI features built into existing platforms, not standalone toys",
    ],
  },
];
