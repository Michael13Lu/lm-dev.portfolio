import Image from "next/image";
import { ArrowRight, MapPin, Languages, Layers, ShieldCheck, Workflow, Target } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { siteConfig } from "@/config/site";

const values = [
  {
    icon: Target,
    title: "Business logic first",
    description:
      "I start from the process — who does what, which data matters, where the real complexity is.",
  },
  {
    icon: Layers,
    title: "Practical over clever",
    description:
      "The solution that fits the problem. Reliable software teams can work with every day.",
  },
  {
    icon: ShieldCheck,
    title: "Built for daily use",
    description:
      "Real users, real conditions: proper access control, clear interfaces, room to grow.",
  },
  {
    icon: Workflow,
    title: "End-to-end ownership",
    description:
      "Requirements, architecture, delivery and handoff — I own the system I deliver.",
  },
];

const stats = [
  { value: "10+", label: "years in production" },
  { value: "3", label: "languages" },
  { value: "Web · Mobile", label: "SaaS · CRM" },
];

// Path in /public to the portrait, or null to show the monogram card instead.
const PORTRAIT: string | null = null;
// Small round photo next to the name (used when there is no large portrait); null = "ML" monogram.
const AVATAR: string | null = "/michael-avatar.png";

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-16 items-start">
          {/* Left — portrait */}
          <AnimatedSection direction="left" className="lg:sticky lg:top-28">
            <div className="relative max-w-sm mx-auto lg:max-w-none">
              {/* soft glow behind the card */}
              <div
                aria-hidden
                className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-indigo-600/25 via-violet-600/10 to-transparent blur-2xl"
              />
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b18] shadow-2xl shadow-black/60">
                {PORTRAIT ? (
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={PORTRAIT}
                      alt="Michael Luboshenko, full-stack developer"
                      fill
                      sizes="(min-width: 1024px) 420px, 90vw"
                      className="object-cover object-top"
                      priority
                    />
                  </div>
                ) : null}

                {/* Identity: monogram (only without a photo), name and role */}
                <div className="relative overflow-hidden px-6 pt-6 pb-5">
                  {!PORTRAIT && (
                    <div
                      aria-hidden
                      className="absolute -top-24 -right-16 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,.28),transparent_65%)]"
                    />
                  )}
                  <div className="relative flex items-center gap-4">
                    {!PORTRAIT &&
                      (AVATAR ? (
                        <div className="relative w-20 h-20 shrink-0 rounded-full p-[2px] bg-gradient-to-br from-indigo-400 to-violet-500 shadow-lg shadow-indigo-900/50">
                          <Image
                            src={AVATAR}
                            alt="Michael Luboshenko"
                            width={160}
                            height={160}
                            quality={90}
                            className="w-full h-full rounded-full object-cover"
                            priority
                          />
                        </div>
                      ) : (
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-900/50 flex items-center justify-center shrink-0">
                          <span className="text-2xl font-extrabold text-white tracking-tight">ML</span>
                        </div>
                      ))}
                    <div className="min-w-0">
                      <p className="text-xl font-semibold text-white tracking-tight">{siteConfig.name}</p>
                      <p className="text-sm text-indigo-300 mt-0.5">
                        Full-Stack Developer · SaaS, Web &amp; Mobile
                      </p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        {siteConfig.availability}
                      </p>
                    </div>
                  </div>

                  <p className="relative text-[11px] uppercase tracking-widest text-slate-500 font-semibold mt-6 mb-2.5">
                    Core stack
                  </p>
                  <div className="relative flex flex-wrap gap-2">
                    {[".NET", "Angular", "Next.js", "React Native", "Node.js", "AWS", "PostgreSQL", "SQL Server"].map(
                      (t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md text-xs font-medium text-indigo-200 bg-indigo-500/10 border border-indigo-400/20"
                        >
                          {t}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 divide-x divide-white/8 border-t border-white/8">
                  {stats.map((s) => (
                    <div key={s.label} className="px-3 py-4 text-center min-w-0">
                      <p className="text-sm sm:text-base font-semibold text-white truncate">{s.value}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mt-4 flex flex-wrap justify-center lg:justify-start gap-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
                  <MapPin size={12} className="text-indigo-400" />
                  Holon, Israel · remote worldwide
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">
                  <Languages size={12} className="text-indigo-400" />
                  {siteConfig.languages}
                </span>
              </div>
            </div>
          </AnimatedSection>

          {/* Right — content */}
          <AnimatedSection direction="right">
            <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">
              About me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-6">
              I build software that organisations actually depend on.
            </h2>

            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p className="text-lg text-slate-300">
                I&apos;m Michael — a full-stack developer with more than ten years of building
                business software, from internal platforms to my own SaaS products.
              </p>
              <p>
                Today I develop internal systems for a public-sector organisation: admin platforms,
                operational dashboards, access control and workflow automation — the software that
                keeps an organisation running. My core stack there is Angular and ASP.NET Core with
                C# on SQL Server.
              </p>
              <p>
                In my own products I work with Next.js, Node.js, React Native, PostgreSQL, Python
                and AWS — a SaaS CRM, a mobile calorie tracker, a Chrome extension and AI tools, all
                with code on GitHub.
              </p>
              <p>
                CRM is a long-standing area for me: several years as a Microsoft Dynamics CRM
                developer for enterprise customers, and now my own SaaS CRM. I build CRMs from
                scratch or connect HubSpot, Salesforce, Zoho or Dynamics to the rest of your
                systems.
              </p>
            </div>

            {/* Values */}
            <div className="grid sm:grid-cols-2 gap-3 mt-8">
              {values.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/8 bg-white/[0.025] p-4 hover:border-indigo-500/30 transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="w-7 h-7 rounded-lg bg-indigo-500/12 border border-indigo-500/20 flex items-center justify-center shrink-0">
                      <Icon size={14} className="text-indigo-400" />
                    </span>
                    <p className="text-white text-sm font-semibold">{title}</p>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <Button href="/contact" size="lg">
                Work with me
                <ArrowRight size={16} />
              </Button>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                or message me on WhatsApp →
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
