export function Projects() {
  const projects = [
    {
      title: "LMS - Learning Management System",
      description:
        "A full-stack MERN application for managing online courses. Features user authentication with role-based access (student, instructor, admin), course management with CRUD operations, secure payment integration with RazorPay, and a responsive design for all devices.",
      tags: ["React", "Node.js", "MongoDB", "Express", "RazorPay", "JWT"],
      link: "https://smart-lms-frontend-vh5n.onrender.com",
    },
    {
      title: "ChatterUp - Real-time Chat Application",
      description:
        "A real-time chat application built with Node.js, Express.js, and Socket.io on the backend. Features room-based chatting, user onboarding with profile pictures, live online notifications, typing indicators, and persistent chat history.",
      tags: ["Socket.io", "Node.js", "MongoDB", "JavaScript", "HTML/CSS"],
      link: "https://chat-app-ovpd.onrender.com",
    },
    {
      title: "My GitHub Profile",
      description:
        "Check out all my projects and contributions on GitHub. Explore my work in MERN stack development, web applications, and more.",
      tags: ["GitHub", "Portfolio", "All Projects"],
      link: "https://github.com/AkashGiri03",
    },
  ]

  return (
    <section id="projects" className="py-20 sm:py-32 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-foreground mb-12">Projects</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              key={project.title}
              className="group rounded-lg border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-lg cursor-pointer block"
            >
              <div className="h-40 bg-gradient-to-br from-accent/10 to-primary/10 rounded-lg mb-4 group-hover:from-accent/20 group-hover:to-primary/20 transition-colors"></div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{project.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block rounded-full bg-secondary/50 px-2 py-1 text-xs text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
