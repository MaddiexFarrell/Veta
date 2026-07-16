import { Reveal } from "./Reveal";

const testimonials = [
  {
    quote:
      "Traditional resumes and interviews only tell part of the story. An assessment-driven approach made technical hiring more objective, more efficient, and far more reliable.",
    name: "Luke Blackamore",
    role: "BGWG Monster",
  },
  {
    quote:
      "It's a very important complex position, so I respect and appreciate the comprehensive nature of the questions.",
    name: "Risk Management Director",
    role: "Candidate",
  },
  {
    quote: "The questions were practical and dealt with real life situations.",
    name: "Financial Services Representative",
    role: "Candidate",
  },
  {
    quote: "95% of the job market would benefit from this tool.",
    name: "Executive Recruiter",
    role: "20+ years of experience",
  },
  {
    quote: "There is nothing like this on the market.",
    name: "Chandale Sutton",
    role: "Director, HR · High Desert PACE",
  },
];

export function Testimonials() {
  return (
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-teal">Proof</p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Trusted by teams who hire for what matters.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal
                as="figure"
                key={t.name}
                delay={i * 70}
                className="flex flex-col rounded-xl border border-line bg-page p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5"
              >
                <div className="flex gap-0.5 text-teal">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink-soft">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal text-sm font-semibold text-page">
                    {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-xs text-faint">{t.role}</p>
                  </div>
                </figcaption>
              </Reveal>
            ))}

            {/* Case study card — slot 6 */}
            <Reveal
              delay={testimonials.length * 70}
              className="flex flex-col rounded-xl border border-line bg-cream p-6 text-ink transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5"
            >
              <p className="eyebrow text-teal">Customer story</p>
              <h3 className="mt-3 flex-1 text-xl font-semibold tracking-tight">
                BGWG Monster × Veta
              </h3>
              <p className="mt-2 text-sm text-muted">
                See how BGWG Monster used Hiring Intelligence to hire with confidence.
              </p>
              <a
                href="#/case-study/bgwg-monster"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal transition hover:text-teal-700"
              >
                Read customer story
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-0.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </Reveal>
          </div>
        </div>
      </section>
  );
}
