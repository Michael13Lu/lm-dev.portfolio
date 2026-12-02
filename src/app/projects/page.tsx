import type { Metadata } from "next";
import { TrendingUp, Github, ExternalLink, Lock } from "lucide-react";
import { professionalProjects, openSourceProjects, categoryLabel } from "@/data/projects";
import type { Project } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Professional work in Dynamics 365 CRM, .NET and Angular business systems, plus open-source projects on GitHub — CRM, e-commerce, mobile, browser extension, and AI tools.",
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card hover accent className="h-full flex flex-col group">
      <div className="flex items-start justify-between gap-3 mb-4">
        <Badge variant="indigo">{categoryLabel(project.category)}</Badge>
        {project.kind === "professional" ? (
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
            <Lock size={11} /> Under NDA
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400">
            <Github size={11} /> Open source
          </span>
        )}
      </div>

      <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-indigo-300 transition-colors">
        {project.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">
        {project.longDescription ?? project.description}
      </p>

      {project.results && project.results.length > 0 && (
        <div className="mb-5 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/12">
          <p className="text-xs text-emerald-400 font-medium flex items-center gap-1.5 mb-2.5">
            <TrendingUp size={12} />
            Outcomes
          </p>
          <ul className="space-y-1.5">
            {project.results.map((r) => (
              <li key={r} className="text-xs text-slate-400 flex items-start gap-2">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-emerald-500 shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      {(project.liveUrl || project.githubUrl) && (
        <div className="flex flex-wrap gap-4 mt-5 pt-4 border-t border-white/6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-indigo-300 hover:text-white transition-colors"
            >
              <ExternalLink size={14} /> Live demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition-colors"
            >
              <Github size={14} /> Source code
            </a>
          )}
        </div>
      )}
    </Card>
  );
}

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-4 text-center">
        <AnimatedSection>
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Portfolio
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-5">
            Selected work
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Business systems and CRM work from 10+ years in industry, plus projects you can open,
            run, and read the code of.
          </p>
        </AnimatedSection>
      </div>

      <section className="py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8">
            <h2 className="text-2xl font-bold text-white tracking-tight mb-2">Professional work</h2>
            <p className="text-slate-400 text-sm max-w-2xl">
              Built as an employee and for employers&apos; customers. The code and data belong to
              them, so these projects are described in general terms.
            </p>
          </AnimatedSection>
          <StaggerContainer className="grid md:grid-cols-2 gap-6">
            {professionalProjects.map((project) => (
              <StaggerItem key={project.id}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8">
            <h2 className="text-2xl font-bold text-white tracking-tight mb-2">Open source</h2>
            <p className="text-slate-400 text-sm max-w-2xl">
              Public projects on GitHub — Next.js, Node.js tooling, React Native, Python, and
              PostgreSQL alongside my core .NET and Angular stack.
            </p>
          </AnimatedSection>
          <StaggerContainer className="grid md:grid-cols-2 gap-6">
            {openSourceProjects.map((project) => (
              <StaggerItem key={project.id}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
