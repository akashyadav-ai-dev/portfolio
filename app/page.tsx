import { SiteNav } from "@/components/site-nav"
import { LoadingScreen } from "@/components/loading-screen"
import { Hero } from "@/components/sections/hero"
import { Marquee } from "@/components/sections/marquee"
import { About } from "@/components/sections/about"
import { Experience } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
import { Skills } from "@/components/sections/skills"
import { Education } from "@/components/sections/education"
import { Publications } from "@/components/sections/publications"
import { Contact, SiteFooter } from "@/components/sections/contact"

export default function Page() {
  return (
    <>
      <LoadingScreen />
      <SiteNav />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Publications />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
