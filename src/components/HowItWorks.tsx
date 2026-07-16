import { Reveal } from "./Reveal";

const steps = [
  {
    n: "01",
    title: "Build your assessment",
    desc: "Create a customizable, role-specific Smart Assessment. Write your own questions or have them generated for you.",
  },
  {
    n: "02",
    title: "Share the link",
    desc: "Drop the link into your existing workflow. Get notified the moment a qualified candidate is found.",
  },
  {
    n: "03",
    title: "Review qualified candidates",
    desc: "Start with the candidates automatically recommended as qualified, each with strengths, fit, and areas for improvement.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="border-t border-line py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-teal">The process</p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            From open role to qualified shortlist.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden border-t border-line sm:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal
              key={step.n}
              delay={i * 90}
              className="border-line pt-8 sm:border-l sm:pl-8 sm:first:border-l-0 sm:first:pl-0"
            >
              <span className="text-sm font-semibold text-teal">{step.n}</span>
              <h3 className="mt-4 text-base font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                {step.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
