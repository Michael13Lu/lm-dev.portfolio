import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Michael Luboshenko — full-stack .NET and Angular developer and Dynamics 365 CRM specialist with 10+ years of experience. Available for remote projects.",
};

export default function AboutPage() {
  return (
    <>
      <div className="pt-16">
        <AboutSection />
        <CTASection />
      </div>
    </>
  );
}
