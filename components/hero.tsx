"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail, Phone } from "lucide-react"

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            RAJAT VALECHA
          </h1>
          <p className="text-xl md:text-2xl text-secondary font-medium">Software Developer</p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Proficient software developer with 3+ years of experience in web and app development. Former Head of
            Computer Science with expertise in leading teams and driving technology initiatives.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <div className="flex items-center gap-2 text-primary">
            <Phone className="w-4 h-4" />
            <span>+91-8960568066</span>
          </div>
          <div className="flex items-center gap-2 text-secondary">
            <Mail className="w-4 h-4" />
            <span>rajat.valecha200@gmail.com</span>
          </div>
          <a
            href="https://github.com/rajat-valecha200"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>Github</span>
          </a>
          <a
            href="https://www.linkedin.com/in/rajatvalecha200/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-chart-5 hover:text-chart-5/80 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => scrollToSection("projects")}
            className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white"
          >
            View My Work
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("contact")}
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
          >
            Get In Touch
          </Button>
        </div>

        <div className="animate-bounce">
          <ArrowDown
            className="w-6 h-6 mx-auto cursor-pointer text-secondary hover:text-accent transition-colors"
            onClick={() => scrollToSection("about")}
          />
        </div>
      </div>
    </section>
  )
}
