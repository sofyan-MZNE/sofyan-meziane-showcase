import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";

import { About } from "@/components/portfolio/About";
import { AmbientLight } from "@/components/portfolio/AmbientLight";
import { Certifications } from "@/components/portfolio/Certifications";
import { ConstructionOverlay } from "@/components/portfolio/ConstructionOverlay";
import { Contact } from "@/components/portfolio/Contact";
import { Ctf } from "@/components/portfolio/Ctf";
import { Education } from "@/components/portfolio/Education";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { Labs } from "@/components/portfolio/Labs";
import { Nav } from "@/components/portfolio/Nav";
import { Projects } from "@/components/portfolio/Projects";
import { Divider } from "@/components/portfolio/Section";
import { Skills } from "@/components/portfolio/Skills";

const title = "Sofyan Meziane — Cybersecurity & AI Engineering Student";
const description =
  "Portfolio of Sofyan Meziane, an engineering student in Cybersecurity and Artificial Intelligence at ENSA Béni Mellal, focused on offensive security, penetration testing, cloud and AI.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="sr-only z-[70] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <AmbientLight />
      <ConstructionOverlay />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Skills />
        <Divider />
        <Projects />
        <Divider />
        <Labs />
        <Divider />
        <Ctf />
        <Divider />
        <Certifications />
        <Divider />
        <Education />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
