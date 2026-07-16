import { Reveal } from "./Reveal";

export function CTA() {
  return (
    <section id="cta" className="bg-cream px-6 py-24 text-ink">
      <div className="relative mx-auto max-w-5xl px-8 sm:px-12">
        <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="eyebrow text-teal">Get started</p>
            <h2 className="mt-4 max-w-md text-3xl font-medium tracking-tight sm:text-4xl">
              Experience the future of hiring.
            </h2>
            <p className="mt-4 max-w-md text-base text-muted">
              Drop Hiring Intelligence into your workflow and watch it supercharge
              your process, so you can focus where it matters most: connecting
              with the rockstars.
            </p>
          </Reveal>

          <form
            id="request-form"
            onSubmit={(e) => e.preventDefault()}
            className="scroll-mt-24 rounded-lg border border-line bg-page p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Full name"
                className="w-full rounded-md border border-line bg-page px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-teal focus:outline-none"
              />
              <input
                type="text"
                placeholder="Company"
                className="w-full rounded-md border border-line bg-page px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-teal focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Email"
                className="w-full rounded-md border border-line bg-page px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-teal focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="w-full rounded-md border border-line bg-page px-4 py-3 text-sm text-ink placeholder:text-faint focus:border-teal focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="mt-4 w-full rounded-full bg-teal px-6 py-3 text-sm font-semibold text-page transition hover:bg-teal-700"
            >
              Request information
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
