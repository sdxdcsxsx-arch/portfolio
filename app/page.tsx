import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { SkillsSection } from "@/components/sections/skills-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { ContactSection } from "@/components/sections/contact-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section - Above the fold */}
      <HeroSection />
      
      {/* About Section - Professional overview */}
      <AboutSection />
      
      {/* Skills Section - Technical expertise */}
      <SkillsSection />
      
      {/* Experience Section - Career timeline */}
      <ExperienceSection />
      
      {/* Contact Section - Professional networking */}
      <ContactSection />
    </main>
  )
}
