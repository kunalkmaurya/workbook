import {
  AccessSection,
  Hero,
  SiteFooter,
  SiteHeader,
  StatsBand,
  SystemsSection,
  WorkflowSection,
} from "@/components/landing";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      <SiteHeader />
      <Hero />
      <SystemsSection />
      <StatsBand />
      <WorkflowSection />
      <AccessSection />
      <SiteFooter />
    </main>
  );
}
