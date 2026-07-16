import { useState } from "react";
import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";

type Feature = {
  title: string;
  desc: string;
  icon: string;
};

type Section = {
  id?: string;
  tag: string;
  title: string;
  subtitle: string;
  features: Feature[];
  mockup: ReactNode;
  reverse?: boolean;
};

function FeatureList({ features }: { features: Feature[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="flex flex-col justify-center gap-2">
      {features.map((f, i) => {
        const isOpen = openIndex === i;
        return (
          <button
            key={f.title}
            type="button"
            onClick={() => setOpenIndex(i)}
            aria-expanded={isOpen}
            className={`w-full rounded-lg p-4 text-left transition ${
              isOpen ? "bg-cream" : "hover:bg-cream/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-ink">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={f.icon} />
                </svg>
              </span>
              <p className="flex-1 text-base font-semibold text-ink">{f.title}</p>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`shrink-0 text-faint transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
            <div
              className={`grid transition-all duration-200 ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="mt-2 pl-8 text-sm leading-relaxed text-muted">{f.desc}</p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

function ProductSection({ id, tag, title, subtitle, features, mockup, reverse }: Section) {
  return (
    <section id={id} className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <span className="inline-flex rounded-full bg-cream px-3 py-1 text-xs font-medium text-muted">
            {tag}
          </span>
          <h2 className="mt-4 max-w-md text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 max-w-md text-base text-muted">{subtitle}</p>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
          <Reveal className={reverse ? "lg:order-2" : ""}>
            <div className="flex h-full min-h-[22rem] items-center justify-center rounded-xl bg-cream p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5 sm:p-10">
              {mockup}
            </div>
          </Reveal>
          <Reveal delay={120} className={reverse ? "lg:order-1" : ""}>
            <FeatureList features={features} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Mockups ---------- */

function FlowStep({ label, badge }: { label: string; badge?: string }) {
  return (
    <div className="w-full max-w-xs">
      <div className="flex items-center gap-2 rounded-md border border-line bg-page px-4 py-3 shadow-sm">
        <span className="flex h-6 w-6 items-center justify-center rounded-sm bg-ink text-page">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3l2 5 5 .5-4 3.5 1.5 5-4.5-3-4.5 3 1.5-5-4-3.5 5-.5z" />
          </svg>
        </span>
        <span className="text-sm font-medium text-ink">{label}</span>
      </div>
      {badge && (
        <p className="mt-1.5 flex items-center gap-1 pl-1 text-xs font-medium text-lime-600">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
          </svg>
          {badge}
        </p>
      )}
    </div>
  );
}

function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b2afae" strokeWidth="2" className="my-1">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

function BuildMockup() {
  return (
    <div className="flex w-full flex-col items-center">
      <p className="eyebrow mb-4 self-start text-faint">New assessment</p>
      <div className="w-full max-w-xs rounded-md border border-lime bg-page px-4 py-3 shadow-sm">
        <div className="flex items-center gap-2 text-ink">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path strokeLinecap="round" d="M21 21l-4-4" />
          </svg>
          <span className="text-sm text-muted">Financial Services Rep</span>
        </div>
      </div>
      <Arrow />
      <FlowStep label="Questions generated" badge="Auto-generated" />
      <Arrow />
      <FlowStep label="Scoring rubric" badge="Auto-generated" />
    </div>
  );
}

function ReviewMockup() {
  const rows = [
    { role: "Financial Services Rep", n: 12, of: 41 },
    { role: "Director, Risk Management", n: 7, of: 23 },
    { role: "SharePoint Developer", n: 9, of: 28 },
  ];
  return (
    <div className="w-full max-w-sm rounded-lg border border-line bg-page p-5 shadow-sm">
      <div className="flex items-center gap-2 border-b border-line pb-3">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />
        </svg>
        <span className="text-sm font-semibold text-ink">Your opportunities</span>
      </div>
      <div className="mt-2 divide-y divide-line">
        {rows.map((r) => (
          <div key={r.role} className="flex items-center justify-between py-3">
            <span className="text-sm text-ink-soft">{r.role}</span>
            <span className="flex items-center gap-1.5 rounded-full bg-cream px-2.5 py-1 text-xs font-semibold text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              {r.n} of {r.of}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnswerMockup() {
  return (
    <div className="w-full max-w-sm rounded-lg border border-line bg-page p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-ink">Candidate response</span>
        <span className="rounded-full bg-teal px-2.5 py-1 text-xs font-semibold text-page">
          Strong fit · 90%
        </span>
      </div>
      <div className="mt-4 rounded-md bg-cream p-3">
        <p className="eyebrow text-faint">Question</p>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          How would you adapt your communication style to help a hesitant client
          open up about their financial needs?
        </p>
      </div>
      <div className="mt-3 rounded-md border border-line p-3">
        <p className="eyebrow text-teal">Answer</p>
        <p className="mt-1 text-xs leading-relaxed text-ink-soft">
          I&rsquo;d take a calm, empathetic approach, starting with small,
          open-ended questions to build trust and moving at their pace.
        </p>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {["Empathetic", "Collaborative", "Client-centered"].map((t) => (
          <span key={t} className="rounded-full bg-cream px-2.5 py-1 text-xs text-muted">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-3 rounded-xl bg-cream p-3">
        <p className="eyebrow text-faint">Candidate fit insight</p>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          With a growth potential score of 90%, the candidate shows adaptability
          and a willingness to learn, suggesting they&rsquo;ll thrive in a
          dynamic environment and take on more responsibility over time.
        </p>
      </div>
    </div>
  );
}

function IntegrationsMockup() {
  const nodes = [
    { label: "Your ATS", icon: "M4 7h16v13H4zM4 7l2-3h12l2 3M9 12h6" },
    { label: "HRIS", icon: "M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M9 7a3 3 0 106 0 3 3 0 00-6 0M21 21v-2a4 4 0 00-3-3.87" },
    { label: "Job boards", icon: "M4 5h16v14H4zM4 9h16M8 13h8M8 16h5" },
    { label: "Career site", icon: "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18" },
  ];

  const Node = ({ label, icon }: { label: string; icon: string }) => (
    <div className="flex items-center justify-center gap-2 rounded-md border border-line bg-page px-4 py-3 text-center text-sm font-semibold text-ink shadow-sm">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-muted">
        <path d={icon} />
      </svg>
      {label}
    </div>
  );

  return (
    <div className="w-full max-w-sm">
      <div className="grid grid-cols-2 gap-3">
        {nodes.slice(0, 2).map((n) => (
          <Node key={n.label} {...n} />
        ))}
      </div>
      <div className="my-3 flex justify-center">
        <div className="rounded-lg bg-teal/10 p-2 ring-1 ring-teal/20">
          <div className="flex h-14 w-14 items-center justify-center rounded-md bg-ink text-teal shadow-md shadow-ink/20">
            <Logo className="h-7 w-7" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {nodes.slice(2).map((n) => (
          <Node key={n.label} {...n} />
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-2 rounded-md border border-line bg-page px-4 py-3 text-center text-sm font-semibold text-ink shadow-sm">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-muted">
          <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
        </svg>
        Partner API
      </div>
    </div>
  );
}

/* ---------- Data ---------- */

const sections: Section[] = [
  {
    id: "features",
    tag: "Build",
    title: "Build your assessment",
    subtitle: "Create a customizable, role-specific Smart Assessment in minutes.",
    mockup: <BuildMockup />,
    features: [
      {
        title: "Role-specific questions",
        desc: "Create a customizable, role-specific Smart Assessment tailored to the job you're hiring for.",
        icon: "M12 20h9M3 20h3M4 4h16v9H4z",
      },
      {
        title: "Generated for you",
        desc: "Write your own questions or have them generated for you, with a scoring rubric built automatically.",
        icon: "M13 2L3 14h7l-1 8 10-12h-7l1-8z",
      },
      {
        title: "90s average build time",
        desc: "Go from an open role to a live assessment in about 90 seconds.",
        icon: "M12 6v6l4 2M12 22a10 10 0 100-20 10 10 0 000 20z",
      },
      {
        title: "One link to share anywhere",
        desc: "Get a single link to drop into your existing workflow and share anywhere.",
        icon: "M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1",
      },
    ],
  },
  {
    tag: "Review",
    title: "Review qualified candidates",
    subtitle: "Start with the candidates automatically recommended as qualified.",
    reverse: true,
    mockup: <ReviewMockup />,
    features: [
      {
        title: "Qualified candidates surfaced",
        desc: "Qualified candidates are surfaced automatically. No manual screening required.",
        icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      },
      {
        title: "Role-fit score",
        desc: "Every candidate gets a role-fit score based on how they think, not which keywords are on their resume.",
        icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
      },
      {
        title: "Recommended shortlist",
        desc: "Start with the candidates automatically recommended as qualified.",
        icon: "M4 6h16M4 12h16M4 18h10",
      },
      {
        title: "Notified the moment they qualify",
        desc: "Get notified the moment a qualified candidate is found.",
        icon: "M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0a3 3 0 11-6 0",
      },
    ],
  },
  {
    tag: "Insights",
    title: "See what a resume can't",
    subtitle: "Real candidate responses, scored for strengths, fit, and areas for improvement.",
    mockup: <AnswerMockup />,
    features: [
      {
        title: "Real candidate responses",
        desc: "See how candidates actually think, in their own words, before you interview.",
        icon: "M8 10h8M8 14h5M21 12a9 9 0 11-4.5-7.8L21 3v6h-6",
      },
      {
        title: "Strengths identified",
        desc: "Empathetic communication, collaborative problem-solving, and client-centered thinking, surfaced for every answer.",
        icon: "M5 13l4 4L19 7",
      },
      {
        title: "Candidate fit insight",
        desc: "A growth-potential read on each candidate: how they'll adapt and grow in the role.",
        icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      },
      {
        title: "Areas for improvement",
        desc: "See where each candidate has room to grow, like limited experience with high-volume portfolios.",
        icon: "M12 9v4m0 4h.01M10.3 3.9l-8 14A2 2 0 004 21h16a2 2 0 001.7-3l-8-14a2 2 0 00-3.4 0z",
      },
    ],
  },
  {
    id: "integrations",
    tag: "Integrations",
    title: "Works with the tools you already use",
    subtitle: "Drop Veta into your existing stack, with two ways to connect.",
    reverse: true,
    mockup: <IntegrationsMockup />,
    features: [
      {
        title: "Connect your ATS",
        desc: "Already using an applicant tracking system? We'll build a custom integration on request.",
        icon: "M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1m-2 8a5 5 0 01-7 0l-3-3a5 5 0 017-7l1 1",
      },
      {
        title: "Build on our Partner API",
        desc: "Third-party companies consume our partner API to plug Veta's hiring intelligence directly into their own products.",
        icon: "M16 18l6-6-6-6M8 6l-6 6 6 6",
      },
      {
        title: "Custom integrations on request",
        desc: "We'll build a custom integration so qualified candidates flow into your existing tools.",
        icon: "M12 2v4m0 12v4m10-10h-4M6 12H2",
      },
      {
        title: "Results land where your team works",
        desc: "Qualified candidates and results land where your team already works.",
        icon: "M4 4h16v12H4zM8 20h8",
      },
    ],
  },
];

export function ProductSections() {
  return (
    <div className="border-t border-line bg-page">
      {sections.map((s, i) => (
        <div key={s.title} className={i % 2 === 1 ? "bg-cream/30" : ""}>
          <ProductSection {...s} />
        </div>
      ))}
    </div>
  );
}
