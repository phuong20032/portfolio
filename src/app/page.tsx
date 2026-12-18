import { Hero } from "@/components/sections/Hero";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { Principles } from "@/components/sections/Principles";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { ExperienceTeaser } from "@/components/sections/ExperienceTeaser";
import { EducationSection } from "@/components/sections/EducationSection";
import { ProjectList } from "@/components/sections/ProjectList";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutTeaser />
      <Principles />
      <SkillsMarquee />
      <ExperienceTeaser />
      <EducationSection />
      <ProjectList projects={projects} showAll index="06" />
    </>
  );
}
