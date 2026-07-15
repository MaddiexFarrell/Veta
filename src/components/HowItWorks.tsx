const steps = [
  {
    step: "01",
    title: "Create your account",
    desc: "Sign up in seconds and connect your existing tools with a few clicks.",
  },
  {
    step: "02",
    title: "Customize your workspace",
    desc: "Tailor Veta to your team with flexible workflows, roles, and dashboards.",
  },
  {
    step: "03",
    title: "Launch and grow",
    desc: "Go live, track your progress, and scale confidently with real-time data.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="border-y border-white/5 bg-white/[0.02] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Up and running in three steps
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="relative">
              <span className="text-5xl font-black text-white/10">{s.step}</span>
              <h3 className="mt-3 text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
