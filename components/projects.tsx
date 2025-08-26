"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

const projects = [
  {
    title: "QKart E-commerce Platform",
    description: "Dynamic e-commerce application with CRUD operations, address management, and responsive design.",
    technologies: ["React.js", "Material UI", "ES6", "REST APIs"],
    metrics: "Enhanced user experience with dynamic rendering",
    category: "Web Application",
    demoUrl: "https://qkart-frontend-three-iota.vercel.app/",
  },
  {
    title: "QTrip Travel Booking",
    description: "Travel booking platform with interactive UI and seamless booking experience.",
    technologies: ["React.js", "Material UI", "React Hooks"],
    metrics: "Streamlined booking process",
    category: "Web Application",
    demoUrl: "https://rajatvalecha-qtrip.netlify.app/",
  },
  {
    title: "Medify Doctor Appointment",
    description: "Healthcare platform for booking doctor appointments with user-friendly interface.",
    technologies: ["React.js", "Material UI", "REST APIs"],
    metrics: "Improved healthcare accessibility",
    category: "Web Application",
    demoUrl: "https://medify-peach.vercel.app/",
  },
  {
    title: "Expense Tracker Application",
    description: "Full-stack expense management app with visual data representation and CRUD operations.",
    technologies: ["React", "Node.js", "Charts", "Local Storage"],
    metrics: "Enhanced financial tracking capabilities",
    category: "Full-Stack Application",
    demoUrl: "https://expense-tracker-seven-tau.vercel.app/",
  },
  {
    title: "iOS Mobile Application",
    description: "Native iOS application built with Swift, featuring modern UI and seamless user experience.",
    technologies: ["Swift", "iOS SDK", "Xcode", "UIKit"],
    metrics: "Native mobile experience with optimized performance",
    category: "Mobile Application",
    demoUrl: "#", // No live demo for iOS app
  },
  {
    title: "BookMyInext",
    description: "Booking website with optimized performance and interactive user interface.",
    technologies: ["PHP", "HTML", "CSS", "jQuery", "Oracle SQL"],
    metrics: "25% reduction in user drop-off rates",
    category: "Web Platform",
    demoUrl: "https://bookmyinext.com/",
  },
  {
    title: "BookMyJagran",
    description: "Booking platform with enhanced user experience and streamlined booking process.",
    technologies: ["PHP", "HTML", "CSS", "jQuery", "Oracle SQL"],
    metrics: "Improved booking efficiency",
    category: "Web Platform",
    demoUrl: "https://bookmyjagran.com/",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Featured Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg leading-tight">{project.title}</CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {project.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>

                <div className="space-y-2">
                  <p className="text-sm font-medium text-accent">{project.metrics}</p>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  {project.demoUrl !== "#" && (
                    <Button size="sm" className="flex-1" onClick={() => window.open(project.demoUrl, "_blank")}>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Live
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
