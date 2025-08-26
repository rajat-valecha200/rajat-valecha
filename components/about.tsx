export function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a passionate software developer with over 3 years of hands-on experience in full-stack development. My
              journey began in education, where I served as Head of Computer Science for 7 years, developing both
              technical skills and leadership capabilities.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Currently at Jagran Prakashan Limited, I've enhanced digital presence by 50% through innovative web and
              iOS applications. I specialize in modern web technologies and have a proven track record of improving
              system efficiency and mentoring development teams.
            </p>
          </div>
          <div className="bg-card p-8 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Quick Facts</h3>
            <ul className="space-y-3">
              <li className="flex justify-between">
                <span className="text-muted-foreground">Experience:</span>
                <span className="font-medium">3+ Years Development</span>
              </li>
              <li className="flex justify-between">
                <span className="text-muted-foreground">Education:</span>
                <span className="font-medium">MCA (8.60 CGPA)</span>
              </li>
              <li className="flex justify-between">
                <span className="text-muted-foreground">Teaching:</span>
                <span className="font-medium">7 Years Leadership</span>
              </li>
              <li className="flex justify-between">
                <span className="text-muted-foreground">Specialization:</span>
                <span className="font-medium">Full-Stack Development</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
