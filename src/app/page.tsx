import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Dashboards } from "@/components/sections/Dashboards";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { Certifications } from "@/components/sections/Certifications";
import { Platforms } from "@/components/sections/Platforms";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Dashboards />
      <CaseStudy />
      <Certifications />
      <Platforms />
      <Contact />
    </>
  );
}
