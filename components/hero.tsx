export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-balance sm:text-5xl lg:text-6xl text-foreground">Hi, I'm Akash</h1>
          <p className="text-lg text-muted-foreground max-w-2xl text-balance">
            A full-stack developer passionate about building beautiful, functional web experiences. I specialize in MERN
            stack development and creating intuitive user interfaces.
          </p>
          <div className="flex gap-4 pt-4">
            <a
              href="#contact"
              className="inline-block rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
            >
              Get in touch
            </a>
            <a
              href="#projects"
              className="inline-block rounded-lg border border-primary px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
            >
              View my work
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
