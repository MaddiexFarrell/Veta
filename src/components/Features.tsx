const features = [
  {
    title: "Lightning-fast setup",
    desc: "Go from signup to live in minutes with guided onboarding and smart defaults.",
    icon: "M13 2L3 14h7l-1 8 10-12h-7l1-8z",
  },
  {
    title: "Built-in analytics",
    desc: "Understand your customers with real-time dashboards and actionable insights.",
    icon: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  },
  {
    title: "Automations that scale",
    desc: "Replace repetitive work with powerful workflows that run on autopilot.",
    icon: "M12 2v4m0 12v4m10-10h-4M6 12H2m15.07-6.07l-2.83 2.83M8.76 15.24l-2.83 2.83m12.14 0l-2.83-2.83M8.76 8.76L5.93 5.93",
  },
  {
    title: "Enterprise-grade security",
    desc: "SOC 2 compliant with SSO, encryption at rest, and granular access controls.",
    icon: "M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z",
  },
  {
    title: "Seamless integrations",
    desc: "Connect the tools you already love with 100+ native integrations.",
    icon: "M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1m-2 8a5 5 0 01-7 0l-3-3a5 5 0 017-7l1 1",
  },
  {
    title: "World-class support",
    desc: "Get help from real humans, whenever you need it, with 24/7 support.",
    icon: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Everything you need to grow
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            One platform to replace the patchwork of tools slowing your team down.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-brand-500/40 hover:bg-white/[0.06]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400 transition group-hover:bg-brand-500/25">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={f.icon} />
                </svg>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
