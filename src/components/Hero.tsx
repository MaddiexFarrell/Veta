export function Hero() {
  return (
    <section className="relative">
      <div
        className="relative bg-cover bg-top"
        style={{ backgroundImage: "url('/hero.png')" }}
      >
        {/* soft scrim to lift text off the busy sky for legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-page/40 via-page/10 to-transparent" />

        {/* fade image into the page at the bottom */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-page" />

        <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col items-center justify-end px-6 pb-24 pt-40 text-center">
          <a
            href="#features"
            className="group mb-8 inline-flex animate-fade-up items-center gap-2 rounded-full bg-ink/50 px-4 py-1.5 text-xs font-medium text-page backdrop-blur-md"
          >
            Review your top candidates today, not next week
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-0.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
            </svg>
          </a>

          <h1 className="max-w-3xl animate-fade-up text-balance text-4xl font-medium leading-[1.05] tracking-tight text-ink sm:text-6xl" style={{ animationDelay: "80ms" }}>
            Hire for what a resume screen can&rsquo;t show.
          </h1>

          <p className="mt-6 max-w-xl animate-fade-up text-pretty text-lg font-normal text-ink-soft" style={{ animationDelay: "160ms" }}>
            Customizable, role-specific Smart Assessments that help you know who
            to interview up front.
          </p>

          <div className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: "240ms" }}>
            <a
              href="#request-form"
              className="w-full rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-page transition hover:bg-ink-soft sm:w-auto"
            >
              Get started
            </a>
            <a
              href="#pricing"
              className="w-full rounded-full border border-ink/20 bg-page/70 px-8 py-3.5 text-sm font-semibold text-ink backdrop-blur transition hover:bg-page sm:w-auto"
            >
              See pricing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
