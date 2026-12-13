import {
  AccessSection,
  FaqSection,
  Hero,
  SiteFooter,
  SiteHeader,
  StatsBand,
  SystemsSection,
  WorkflowSection,
  WorkspacesShowcaseSection,
} from "@/components/landing";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F4F4F4] text-[#161616]">
      <SiteHeader />
      <Hero />
      <SystemsSection />
      <StatsBand />
      <WorkflowSection />
      <WorkspacesShowcaseSection />
      <FaqSection />
      <AccessSection />
      <SiteFooter />
    </main>
  );
}
