export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-32 border-t border-border">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-foreground mb-4">Let's work together</h2>
        <p className="text-muted-foreground mb-12 text-lg">
          I'm always interested in hearing about new projects and opportunities.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-12">
          <div className="flex flex-col items-center">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Email</h3>
            <a
              href="mailto:akashgirin108@gmail.com"
              className="text-lg font-medium text-primary hover:underline transition-colors"
            >
              akashgirin108@gmail.com
            </a>
          </div>
          <div className="hidden sm:block w-px h-12 bg-border"></div>
          <div className="flex flex-col items-center">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">Phone</h3>
            <a href="tel:+919920265175" className="text-lg font-medium text-primary hover:underline transition-colors">
              +91 9920265175
            </a>
          </div>
        </div>

        <a
          href="mailto:akashgirin108@gmail.com"
          className="inline-block rounded-lg bg-primary px-8 py-4 text-base font-medium text-primary-foreground transition-transform hover:scale-105"
        >
          Send me an email
        </a>
      </div>
    </section>
  )
}
