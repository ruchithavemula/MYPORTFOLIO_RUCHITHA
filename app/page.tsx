'use client';

import { Navbar } from '@/components/portfolio/navbar';
import { Hero } from '@/components/portfolio/hero';
import { About } from '@/components/portfolio/about';
import { Skills } from '@/components/portfolio/skills';
import { Projects } from '@/components/portfolio/projects';
import { Experience } from '@/components/portfolio/experience';
import { Achievements } from '@/components/portfolio/achievements';
import { GitHubSection } from '@/components/portfolio/github-section';
import { Education } from '@/components/portfolio/education';
import { Contact } from '@/components/portfolio/contact';
import { Footer } from '@/components/portfolio/footer';
import { Particles } from '@/components/portfolio/particles';
import { MouseGlow } from '@/components/portfolio/mouse-glow';
import { ScrollProgress } from '@/components/portfolio/scroll-progress';
import { BackToTop } from '@/components/portfolio/back-to-top';

export default function Home() {
  return (
    <>
      <Particles />
      <MouseGlow />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <GitHubSection />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
