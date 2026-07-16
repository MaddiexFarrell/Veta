import { Reveal } from "./Reveal";

export function SkyStatement() {
  return (
    <section className="px-4 py-6">
      <div
        className="relative overflow-hidden rounded-xl bg-cover bg-center"
        style={{ backgroundImage: "url('/sky.png')" }}
      >
        <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center px-6 py-28 text-center sm:py-36">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-medium text-ink backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Hiring Intelligence
          </span>

          <h2 className="text-balance text-3xl font-medium leading-tight tracking-tight text-white drop-shadow-sm sm:text-5xl">
            A resume tells you where someone&rsquo;s been. Not how they think.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base text-white/90 drop-shadow-sm sm:text-lg">
            The best candidate is rarely the best on paper. Smart Assessments let
            candidates show their capabilities before interviews.
          </p>

          <a
            href="#features"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white/90"
          >
            See what a resume can&rsquo;t
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-0.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
