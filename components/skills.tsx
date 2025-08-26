"use client"

const skills = [
  { name: "JavaScript", level: 90, color: "bg-gradient-to-r from-chart-1 to-chart-2" },
  { name: "React.js", level: 85, color: "bg-gradient-to-r from-chart-2 to-chart-3" },
  { name: "PHP", level: 80, color: "bg-gradient-to-r from-chart-3 to-chart-4" },
  { name: "Swift", level: 75, color: "bg-gradient-to-r from-chart-4 to-chart-5" },
  { name: "Node.js", level: 80, color: "bg-gradient-to-r from-chart-5 to-chart-1" },
  { name: "SQL", level: 85, color: "bg-gradient-to-r from-primary to-secondary" },
  { name: "HTML/CSS", level: 90, color: "bg-gradient-to-r from-secondary to-accent" },
  { name: "MongoDB", level: 70, color: "bg-gradient-to-r from-accent to-chart-5" },
]

const technologies = [
  "REST APIs",
  "Express.js",
  "Bootstrap",
  "Material UI",
  "Flexbox",
  "MySQL",
  "Git",
  "Netlify",
  "Vercel",
  "Figma",
  "UIKit",
  "Core Data",
]

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-b from-muted/30 to-secondary/5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Skills & Technologies
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-primary">Programming Languages</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-secondary font-semibold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full ${skill.color} transition-all duration-1000 ease-out rounded-full`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-8 text-secondary">Technologies & Tools</h3>
            <div className="grid grid-cols-2 gap-4">
              {technologies.map((tech, index) => (
                <div
                  key={tech}
                  className={`bg-card p-4 rounded-lg text-center hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-${
                    index % 3 === 0 ? "primary" : index % 3 === 1 ? "secondary" : "accent"
                  } hover:shadow-lg`}
                  style={{
                    background:
                      index % 3 === 0
                        ? "linear-gradient(135deg, rgb(37 99 235 / 0.1), rgb(6 182 212 / 0.1))"
                        : index % 3 === 1
                          ? "linear-gradient(135deg, rgb(6 182 212 / 0.1), rgb(245 158 11 / 0.1))"
                          : "linear-gradient(135deg, rgb(245 158 11 / 0.1), rgb(16 185 129 / 0.1))",
                  }}
                >
                  {tech}
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <h4 className="text-lg font-medium text-accent">Operating Systems</h4>
              <div className="flex flex-wrap gap-2">
                {["Windows", "macOS", "Linux"].map((os, index) => (
                  <span
                    key={os}
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      index === 0
                        ? "bg-primary text-primary-foreground"
                        : index === 1
                          ? "bg-secondary text-secondary-foreground"
                          : "bg-accent text-accent-foreground"
                    }`}
                  >
                    {os}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
