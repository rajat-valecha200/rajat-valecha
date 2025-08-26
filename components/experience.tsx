import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    title: "Software Developer",
    company: "Jagran Prakashan Limited",
    location: "Kanpur, Uttar Pradesh",
    period: "Sept 2022 - Present",
    achievements: [
      "Enhanced digital presence and user engagement by 50% through website and iOS app development",
      "Led migration of legacy systems to modern architectures, improving efficiency and scalability",
      "Conducted code reviews and mentored junior developers",
      "Collaborated with cross-functional teams on new feature implementation",
    ],
    technologies: ["PHP", "Swift", "HTML", "CSS", "JavaScript", "SQL"],
  },
  {
    title: "Head of Computer Science",
    company: "Dr. Virendra Swarup Education Center",
    location: "Kanpur, U.P.",
    period: "July 2018 - Sept 2022",
    achievements: [
      "Led a team of computer science teachers, providing guidance and training",
      "Developed and managed websites and payment systems for school applications",
      "Improved teaching effectiveness through innovative training programs",
      "Managed technology initiatives across the institution",
    ],
    technologies: ["Python", "SQL", "Web Development", "Team Leadership"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Professional Experience</h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div>
                    <CardTitle className="text-xl">{exp.title}</CardTitle>
                    <p className="text-lg text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground">{exp.location}</p>
                  </div>
                  <Badge variant="secondary" className="w-fit">
                    {exp.period}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{achievement}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
