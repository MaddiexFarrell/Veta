export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10rem] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand-500/25 blur-[120px]" />
        <div className="absolute right-[-10rem] top-40 h-[28rem] w-[28rem] rounded-full bg-fuchsia-500/15 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-20 text-center sm:pt-28">
        <a
          href="#features"
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-200"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
          New — Veta 2.0 is live
        </a>

        <h1 className="mx-auto max-w-4xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
          Launch faster.{" "}
          <span className="bg-gradient-to-r from-brand-400 via-brand-500 to-fuchsia-400 bg-clip-text text-transparent">
            Grow smarter.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-slate-300">
          Veta is the all-in-one platform that helps modern teams ship their
          product, delight customers, and scale revenue — without the busywork.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#cta"
            className="w-full rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-400 sm:w-auto"
          >
            Start for free
          </a>
          <a
            href="#how"
            className="w-full rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
          >
            See how it works
          </a>
        </div>

        <p className="mt-4 text-xs text-slate-400">
          No credit card required · Free 14-day trial
        </p>

        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="flex items-center gap-1.5 px-3 py-2">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-green-400/80" />
            </div>
            <div className="grid gap-4 rounded-xl bg-gradient-to-br from-slate-900 to-ink p-6 sm:grid-cols-3">
              {[
                { label: "Revenue", value: "$128,400", sub: "+24% MoM" },
                { label: "Active users", value: "18,240", sub: "+12% WoW" },
                { label: "Conversion", value: "6.8%", sub: "+1.4 pts" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-white/10 bg-white/5 p-5 text-left"
                >
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-2xl font-bold text-white">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium text-emerald-400">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
