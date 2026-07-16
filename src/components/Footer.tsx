const columns = [
  {
    title: "Navigate",
    links: [
      { label: "Product", href: "#features" },
      { label: "How it works", href: "#how" },
      { label: "Integrations", href: "#integrations" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Use", href: "#" },
      { label: "Email", href: "mailto:hello@veta.com" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      className="relative bg-cover bg-center text-white"
      style={{ backgroundImage: "url('/footer.png')" }}
    >
      <div className="absolute inset-0 bg-ink/40" />
      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center">
              <img src="/veta-logo.png?v=2" alt="Veta" className="h-6 w-auto brightness-0 invert" />
            </a>
            <p className="mt-4 max-w-xs text-sm text-white/70">
              Hire for what a resume screen can&rsquo;t show.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-white/70 transition hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-white/20 pt-6">
          <p className="text-sm text-white/70">
            © {new Date().getFullYear()} Veta, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
