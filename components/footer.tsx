export function Footer() {
  return (
    <footer className="bg-card border-t py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-muted-foreground">
              © 2025 Developed by <span className="font-semibold text-foreground">Rajat Valecha</span>
            </p>
          </div>
          <div className="flex gap-6">
            <a
              href="https://www.linkedin.com/in/rajatvalecha200/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/rajat-valecha200"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
