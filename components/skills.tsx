export function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React", "HTML", "CSS", "JavaScript", "Bootstrap","Tailwind CSS"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "MongoDB", "Java", "API Design"],
    },
    {
      title: "Stack & Tools",
      skills: ["MERN", "Git/Github","Vscode", "AI"],
    },
  ]

  return (
    <section className="py-20 sm:py-32 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground mb-12">Skills</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {skillCategories.map((category) => (
            <div key={category.title} className="rounded-lg border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
