import { Reveal } from "./Reveal";

const plans = [
  {
    name: "Starter",
    price: "$1",
    period: "/assessment",
    desc: "Perfect for small businesses with occasional hiring needs.",
    features: [
      "Unlimited active job assessments",
      "Pay only when a candidate completes an assessment",
      "Email support",
    ],
    cta: "Get started",
    highlighted: false,
  },
  {
    name: "Enterprise",
    price: "$500",
    period: "/user/month",
    desc: "For organizations with high-volume hiring needs.",
    features: [
      "Unlimited active job assessments",
      "Unlimited candidate assessments per month",
      "Dedicated account manager",
    ],
    cta: "Get started",
    highlighted: true,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="border-t border-line py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-teal">Pricing</p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Simple &amp; transparent pricing.
          </h2>
          <p className="mt-4 text-lg text-muted">
            Choose the plan that works best for your hiring needs.
          </p>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-4xl items-stretch gap-6 md:grid-cols-2">
          {plans.map((plan, i) => (
            <Reveal
              key={plan.name}
              delay={i * 90}
              className={`relative flex flex-col overflow-hidden rounded-xl border bg-cream/50 p-8 text-ink transition duration-300 hover:-translate-y-1 ${
                plan.highlighted
                  ? "border-teal shadow-lg shadow-ink/5"
                  : "border-line hover:border-ink/20"
              }`}
            >
              <div className="relative flex flex-1 flex-col">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-ink">{plan.name}</h3>
                  {plan.highlighted && (
                    <span className="rounded-full bg-teal px-3 py-1 text-xs font-semibold text-page">
                      Most popular
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm text-muted">{plan.desc}</p>

                <p className="mt-6 flex items-end gap-1">
                  <span
                    className={`text-4xl font-semibold tracking-tight ${
                      plan.highlighted ? "text-teal" : "text-ink"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span className="mb-1 text-sm text-muted">{plan.period}</span>
                </p>

                <div className="mt-6 border-t border-line" />

                <ul className="mb-8 mt-6 space-y-3">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm text-muted"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>

                <a
                  href="#request-form"
                  className={`mt-auto block rounded-full px-5 py-3 text-center text-sm font-semibold transition ${
                    plan.highlighted
                      ? "bg-teal text-page hover:bg-teal-700"
                      : "bg-ink text-page hover:bg-ink-soft"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
