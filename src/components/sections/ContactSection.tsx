"use client";

import { useState } from "react";
import {
  Send,
  Mail,
  Clock,
  Globe,
  Linkedin,
  Languages,
  ArrowUpRight,
  Phone,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { siteConfig } from "@/config/site";

const contactInfo: { icon: React.ElementType; label: string; value: string; href?: string }[] = [
  ...(siteConfig.email
    ? [{ icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` }]
    : []),
  { icon: MessageCircle, label: "WhatsApp", value: "Chat on WhatsApp", href: siteConfig.whatsapp },
  { icon: Phone, label: "Phone", value: siteConfig.phone, href: siteConfig.phoneHref },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Message me on LinkedIn",
    href: siteConfig.socials.linkedin,
  },
  { icon: Globe, label: "Location", value: siteConfig.location },
  { icon: Languages, label: "Languages", value: siteConfig.languages },
  { icon: Clock, label: "Response time", value: "Within 24 hours on working days" },
];

const budgetOptions = [
  { value: "<5k", label: "Under $5,000" },
  { value: "5k-15k", label: "$5,000 – $15,000" },
  { value: "15k-50k", label: "$15,000 – $50,000" },
  { value: "50k+", label: "$50,000+" },
  { value: "ongoing", label: "Ongoing retainer" },
  { value: "hourly", label: "Hourly / small task" },
];

interface FormState {
  name: string;
  email: string;
  budget: string;
  message: string;
}

const initialForm: FormState = { name: "", email: "", budget: "", message: "" };

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  // idle → sending → sent | error. "opened" = mailto fallback was used (no form key).
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "opened">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // With a Web3Forms key the message is delivered straight to siteConfig.email.
  // Without one, the form falls back to composing the email in the visitor's mail app.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const budget = budgetOptions.find((b) => b.value === form.budget)?.label ?? "Not specified";
    const subject = `Project enquiry from ${form.name}`;

    if (!siteConfig.formKey) {
      const body = [
        form.message,
        "",
        "---",
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Budget: ${budget}`,
      ].join("\n");
      window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      setStatus("opened");
      return;
    }

    // Honeypot: bots fill hidden fields, people don't.
    const botcheck = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)
      ?.checked;
    if (botcheck) return;

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: siteConfig.formKey,
          subject,
          from_name: `${siteConfig.shortName} portfolio`,
          name: form.name,
          email: form.email,
          replyto: form.email,
          budget,
          message: form.message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`);
      // WhatsApp copy for the owner; best effort, the email above is the record.
      fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          budget,
          message: form.message,
        }),
        keepalive: true,
      }).catch(() => {});
      setStatus("sent");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.06] transition-all duration-200";

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-14">
            <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">
              Get in touch
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
              Tell me about your project
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Describe what you need to build, fix, or integrate. I read every message personally
              and reply within 24 hours on working days.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact info */}
          <AnimatedSection direction="left" className="lg:col-span-1 flex flex-col gap-4">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <Card key={label} className="flex items-start gap-4 py-4">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/12 border border-indigo-500/20 flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-indigo-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 font-medium mb-0.5">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-sm text-slate-300 hover:text-white transition-colors break-words"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-slate-300">{value}</p>
                  )}
                </div>
              </Card>
            ))}
          </AnimatedSection>

          {/* Contact form */}
          <AnimatedSection direction="right" className="lg:col-span-2">
            <Card accent className="p-8">
              {!siteConfig.email ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 rounded-full bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center mx-auto mb-4">
                    <MessageCircle size={20} className="text-indigo-400" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">
                    The fastest way to reach me
                  </h3>
                  <p className="text-slate-400 text-sm max-w-md mx-auto mb-6">
                    Message me on WhatsApp or LinkedIn with a short description of the project, the
                    timeline, and an approximate budget.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={siteConfig.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors"
                    >
                      <MessageCircle size={16} />
                      Chat on WhatsApp
                    </a>
                    <a
                      href={siteConfig.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/12 hover:border-white/25 hover:bg-white/5 text-white font-medium transition-colors"
                    >
                      Message me on LinkedIn
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                  <p className="text-slate-500 text-sm mt-5">
                    Or call{" "}
                    <a href={siteConfig.phoneHref} className="text-slate-300 hover:text-white whitespace-nowrap">
                      {siteConfig.phone}
                    </a>
                  </p>
                </div>
              ) : status === "sent" ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center mx-auto mb-4">
                    <Mail size={20} className="text-emerald-400" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">Message sent</h3>
                  <p className="text-slate-400 text-sm max-w-md mx-auto">
                    Thanks — your message is in my inbox. I&apos;ll reply to the email you gave
                    within 24 hours on working days.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-5 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : status === "opened" ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center mx-auto mb-4">
                    <Mail size={20} className="text-emerald-400" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">Your email is ready</h3>
                  <p className="text-slate-400 text-sm max-w-md mx-auto">
                    Your mail app should have opened with the message filled in — press Send there.
                    If nothing opened, write to{" "}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-indigo-300 hover:text-white"
                    >
                      {siteConfig.email}
                    </a>{" "}
                    or message me on LinkedIn.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-5 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    Back to the form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs text-slate-500 font-medium mb-1.5">
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Jane Smith"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs text-slate-500 font-medium mb-1.5">
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="jane@company.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-budget" className="block text-xs text-slate-500 font-medium mb-1.5">
                      Project budget (approx.)
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="" className="bg-[#0d0d1f]">
                        Select a range…
                      </option>
                      {budgetOptions.map((b) => (
                        <option key={b.value} value={b.value} className="bg-[#0d0d1f]">
                          {b.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs text-slate-500 font-medium mb-1.5">
                      Tell me about your project
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="What do you need built, fixed, or integrated? Is it a SaaS product, a mobile app, a CRM or an internal system? What is the timeline?"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === "error" && (
                    <p role="alert" className="text-sm text-rose-300 bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3">
                      The message didn&apos;t go through. Please try again, or write to{" "}
                      <a href={`mailto:${siteConfig.email}`} className="underline hover:text-white">
                        {siteConfig.email}
                      </a>{" "}
                      or on{" "}
                      <a
                        href={siteConfig.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-white"
                      >
                        WhatsApp
                      </a>
                      .
                    </p>
                  )}

                  <Button type="submit" size="lg" className="w-full" disabled={status === "sending"}>
                    {siteConfig.formKey
                      ? status === "sending"
                        ? "Sending…"
                        : "Send message"
                      : "Write the email"}
                    <Send size={16} />
                  </Button>
                  <p className="text-xs text-slate-500 text-center">
                    {siteConfig.formKey
                      ? `Goes straight to my inbox — I reply within 24 hours on working days.`
                      : "Opens your mail app with the message filled in."}
                  </p>
                </form>
              )}
            </Card>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
