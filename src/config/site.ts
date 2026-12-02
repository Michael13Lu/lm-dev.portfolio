/**
 * Site-wide configuration — Michael Luboshenko personal portfolio.
 */
export const siteConfig = {
  name: "Michael Luboshenko",
  shortName: "Michael Lu",
  title: "Michael Luboshenko — Full-Stack Developer for SaaS, Web & Mobile Apps",
  description:
    "Full-stack developer with 10+ years of experience building SaaS products, web and mobile apps, and internal business systems with .NET, Angular, Next.js, React Native, and AWS. Remote, for companies worldwide.",
  url: "https://lm-dev-portfolio.vercel.app",
  tagline: "SaaS, web and mobile apps, built end to end for companies worldwide.",
  // Public contact email shown on the site and used by the contact form.
  // Leave empty to hide email links (the form then points visitors to LinkedIn).
  email: "michael13lu@gmail.com",
  // Web3Forms access key (public by design; it only lets the form send to the email above).
  // Empty = the form falls back to opening the visitor's mail app.
  formKey: "27a7b5f4-c928-4cdf-b6a5-c7f8bbf608f0",
  // Phone shown on the site (display form) and its WhatsApp chat link.
  phone: "+972 54-732-3490",
  phoneHref: "tel:+972547323490",
  whatsapp: "https://wa.me/972547323490",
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
    "SaaS developer",
    "web app developer",
    "mobile app developer",
    "React Native developer",
    "Next.js developer",
    "MVP development",
    "custom CRM development",
    "CRM API integration",
    "HubSpot integration",
    "Salesforce integration",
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
