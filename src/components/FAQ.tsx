const faqs = [
  {
    q: "How long does it take to get started?",
    a: "Most teams are up and running in under 15 minutes. Our guided onboarding walks you through connecting your tools and setting up your workspace.",
  },
  {
    q: "Can I change plans later?",
    a: "Absolutely. You can upgrade, downgrade, or cancel at any time from your billing settings — no long-term contracts required.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. Veta is SOC 2 Type II compliant, encrypts data at rest and in transit, and offers SSO and granular access controls on higher plans.",
  },
  {
    q: "Do you offer a free trial?",
    a: "Every paid plan comes with a free 14-day trial. No credit card required to start, and you can keep using the free Starter plan forever.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-left text-base font-semibold text-white">
                {faq.q}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="shrink-0 text-slate-400 transition group-open:rotate-45"
                >
                  <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
