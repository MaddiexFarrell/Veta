import { useEffect, useState } from "react";

const links = [
  { label: "Product", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Integrations", href: "#integrations" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-page/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#" className="flex items-center">
          <img src="/veta-logo.png?v=2" alt="Veta" className="h-6 w-auto" />
        </a>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-soft/80 transition hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="https://login.youropportunity.co/u/login?state=hKFo2SBSUUdUcTd5RDdhbElERUQ3X29pY1ROdk5UZE1sdk1RNqFur3VuaXZlcnNhbC1sb2dpbqN0aWTZIEVFaHMwYnFwUUQ4TXI3VTJCdURLWWdBS3E1dlplaDBio2NpZNkgdXpTNENzR0lYSEtmNFFQTWdONTRWOWg4MU5hQThrejk"
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-ink-soft/80 transition hover:text-ink"
          >
            Login
          </a>
          <a
            href="#request-form"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-page transition hover:bg-ink-soft"
          >
            Start now
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-ink md:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="mx-4 rounded-lg border border-line bg-page/95 px-6 py-4 shadow-lg backdrop-blur md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-muted"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://login.youropportunity.co/u/login?state=hKFo2SBSUUdUcTd5RDdhbElERUQ3X29pY1ROdk5UZE1sdk1RNqFur3VuaXZlcnNhbC1sb2dpbqN0aWTZIEVFaHMwYnFwUUQ4TXI3VTJCdURLWWdBS3E1dlplaDBio2NpZNkgdXpTNENzR0lYSEtmNFFQTWdONTRWOWg4MU5hQThrejk"
              onClick={() => setOpen(false)}
              className="rounded-full border border-ink/20 px-5 py-2 text-center text-sm font-semibold text-ink"
            >
              Login
            </a>
            <a
              href="#request-form"
              onClick={() => setOpen(false)}
              className="rounded-full bg-ink px-5 py-2 text-center text-sm font-semibold text-page"
            >
              Start now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
