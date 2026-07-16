import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView";
import { Reveal } from "./Reveal";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

function CountUp({ value }: { value: string }) {
  const match = value.match(/^([\d.]+)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;

  const { ref, inView } = useInView<HTMLParagraphElement>();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || !Number.isFinite(target)) return;
    if (prefersReducedMotion()) {
      setDisplay(target);
      return;
    }

    const duration = 1200;
    let raf = 0;
    let start: number | null = null;

    const tick = (now: number) => {
      if (start === null) start = now;
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <p
      ref={ref}
      className="text-5xl font-semibold tracking-tight text-ink sm:text-6xl"
    >
      {display.toFixed(decimals)}
      {suffix}
    </p>
  );
}

const stats = [
  { value: "700+", label: "Doors to opportunity opened" },
  { value: "10+", label: "Offers extended" },
  { value: "4.8/5", label: "Candidate satisfaction" },
];

const cols = [
  {
    title: "Surface qualified candidates",
    desc: "Get notified the moment a qualified candidate is found. No manual screening, no waiting.",
    icon: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  },
  {
    title: "Role-fit, not keywords",
    desc: "Every candidate gets a role-fit score based on how they think, not which words are on their resume.",
    icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  },
  {
    title: "Insight for every candidate",
    desc: "Strengths, fit, and areas for improvement laid out for every applicant, automatically.",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
];

export function Stats() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal
          as="h2"
          className="max-w-xl text-3xl font-medium leading-tight tracking-tight text-ink sm:text-5xl"
        >
          Designed to convert.
          <br />
          Built to scale.
        </Reveal>

        <div className="mt-14 flex flex-col gap-8 sm:flex-row sm:gap-16">
          {stats.map((s) => (
            <div key={s.label}>
              <CountUp value={s.value} />
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-px overflow-hidden border-t border-line sm:grid-cols-3">
          {cols.map((c, i) => (
            <Reveal key={c.title} delay={i * 90} className="border-line pt-8 sm:border-l sm:pl-8 sm:first:border-l-0 sm:first:pl-0">
              <div className="flex h-9 w-9 items-center justify-center rounded border border-line text-ink">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={c.icon} />
                </svg>
              </div>
              <h3 className="mt-4 text-base font-semibold text-ink">{c.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                {c.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
