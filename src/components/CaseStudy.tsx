import { Footer } from "./Footer";

const stats = [
  { value: "95%", label: "Top candidate role fit" },
  { value: "Jul 2025", label: "Partnership began" },
  { value: "Still excelling", label: "Hire as of May 2026" },
];

const paragraphs = [
  "Luke Blackamore, CTO & Founder of BGWG Monster, was looking for an alternative way to screen talent that wasn't resume based.",
  "We partnered with Luke in July 2025 and immediately supported a search for a SharePoint developer for a government contract. Luke was explicit: this role required skills outside his own wheelhouse, and he wanted a more in-depth process that centered on capability.",
  "The challenge was clear: a resume listing \u201cSharePoint experience\u201d told him nothing about actual depth, problem-solving ability, or readiness for the environment. He needed a way to objectively measure capability.",
  "Through our Hiring Intelligence technology, two candidates were given customized, role-specific Smart Assessments that evaluated them on their ability to do the job. One candidate scored a 95% role fit, the other a 90%. The higher score was driven by more demonstrated real-world experience \u2014 a nuance that could only be surfaced through this process. Luke confirmed Veta identified the stronger candidate, and the hire was made in July 2025.",
  "As of May 2026, that person is still with BGWG Monster \u2014 and they continue to excel.",
  "Since then, we supported a second search for a .NET developer. A strong candidate was identified and offered the role; due to budgetary constraints, the offer was ultimately rescinded. The process delivered, the circumstances didn't.",
];

const quotes = [
  {
    quote:
      "Veta helped us look beyond resumes and validate actual technical capability before hiring. I was specifically looking for someone in an area outside my own core expertise, so having an objective assessment process was extremely valuable. The results aligned with what we saw in the real world, and the developer we hired continues to perform exceptionally well for us today. The process gave us far more confidence than a traditional resume-and-interview approach alone.",
    name: "Luke Blackamore",
    role: "CTO & Founder, BGWG Monster",
  },
  {
    quote:
      "Filling out the survey for the role I applied for was a very smooth experience. I enjoyed how easy it was to complete the questionnaire from my phone. Many platforms in this style aren't as smooth. Overall it was a great experience!",
    name: "Hired candidate",
    role: "SharePoint Developer",
  },
];

export function CaseStudy() {
  return (
    <div className="min-h-screen bg-page text-ink-soft selection:bg-lime/40">
      <header className="sticky top-0 z-40 border-b border-line bg-page/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center">
            <img src="/veta-logo.png?v=2" alt="Veta" className="h-6 w-auto" />
          </a>
          <a
            href="#"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-ink"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:-translate-x-0.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            Back to home
          </a>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 py-16">
        <p className="eyebrow text-teal">Case study</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          BGWG Monster × Veta
        </h1>
        <p className="mt-4 text-lg text-muted">
          How a technical powerhouse went beyond the resume.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 rounded-xl border border-line bg-cream/50 p-6 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-semibold tracking-tight text-teal">{s.value}</p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 space-y-5">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="text-base leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-10 space-y-5">
          {quotes.map((q) => (
            <figure
              key={q.name}
              className="rounded-lg border-l-2 border-teal bg-cream/60 p-6"
            >
              <blockquote className="text-base italic leading-relaxed text-ink-soft">
                &ldquo;{q.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold text-ink">{q.name}</span>
                <span className="text-faint"> · {q.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 rounded-xl bg-cream p-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base font-medium text-ink">
            Ready to hire for what a resume can&rsquo;t show?
          </p>
          <a
            href="#request-form"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-page transition hover:bg-ink-soft"
          >
            Get started
          </a>
        </div>
      </article>

      <Footer />
    </div>
  );
}
