export function About() {
  return (
    <section id="about" className="py-20 sm:py-32 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16 lg:gap-20">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-8">About me</h2>
            <div className="h-64 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg"></div>
          </div>
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              I'm an Software Developer with a passion for web development. I specialize in building modern, scalable
              full-stack applications that solve real-world problems. With expertise in the MERN stack and a commitment
              to clean code, I transform ideas into powerful digital solutions that drive business growth and user
              satisfaction.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I believe in clean code, thoughtful design, and continuous learning. When I'm not coding, you can find me
              reading about new technologies, contributing to open source, or enjoying the outdoors.
            </p>
            <div className="pt-4">
              <p className="text-sm text-muted-foreground uppercase tracking-wide mb-4">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {["React", "Next.js", "TypeScript", "Tailwind", "Node.js"].map((tech) => (
                  <span
                    key={tech}
                    className="inline-block rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                  >
                    {tech}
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
