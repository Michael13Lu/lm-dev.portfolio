/**
 * Site-wide configuration — Michael Luboshenko personal portfolio.
 */
export const siteConfig = {
  name: "Michael Luboshenko",
  shortName: "Michael Lu",
  title: "Michael Luboshenko — Full-Stack .NET, Angular & Dynamics 365 CRM Developer",
  description:
    "Full-stack developer with 10+ years of experience: .NET Core and Angular web applications, Microsoft Dynamics 365 CRM customisation, integrations and reports, and cloud deployment on AWS. Remote, for companies worldwide.",
  url: "https://lm-dev-portfolio.vercel.app",
  tagline: "Web applications, CRM customisation and integrations for companies worldwide.",
  // Public contact email shown on the site and used by the contact form.
  // Leave empty to hide email links (the form then points visitors to LinkedIn).
  email: "",
  location: "Holon, Israel — working remotely worldwide",
  availability: "Open to remote projects worldwide",
  languages: "English, Hebrew, Russian",

  // Social links (empty values are hidden)
  socials: {
    github: "https://github.com/Michael13Lu",
    linkedin: "https://www.linkedin.com/in/michael-luboshenko-549408a4",
  },

  // Contact link
  bookingUrl: "/contact",

  // SEO
  keywords: [
    "full-stack developer",
    "freelance .NET developer",
    "ASP.NET Core developer",
    "Angular developer",
    "Dynamics 365 CRM developer",
    "Dynamics CRM plugins",
    "CRM customisation",
    "CRM integration",
    "SSIS",
    "SSRS",
    "SQL Server",
    "PostgreSQL",
    "AWS",
    "Node.js",
    "Python",
    "internal tools",
    "dashboards",
    "API integrations",
    "process automation",
    "remote developer",
    "Israel software developer",
  ],

  // Open Graph image (in /public)
  ogImage: "/og-image.png",
} as const;
