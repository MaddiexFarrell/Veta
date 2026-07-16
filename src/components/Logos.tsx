const logos = [
  { name: "Intria", src: "/logos/INTRIA.png" },
  { name: "ICTools", src: "/logos/ICTOOLS.png" },
  { name: "Gaggle Social", src: "/logos/Gaggle.png" },
  { name: "Figure 8 Tea Project", src: "/logos/figure8-transparent.png" },
  { name: "Sol Rise", src: "/logos/sol_rise_logo.png" },
  { name: "Greencard", src: "/logos/Greencard-transparent.png" },
  { name: "High Desert PACE", src: "/logos/highdesert.png" },
  { name: "BGWG Monster Media", src: "/logos/big_wig.png" },
  { name: "Clear Square Group", src: "/logos/clearsqauregroup2.png" },
  { name: "Craftology", src: "/logos/CRAFTOLOGY.png" },
  { name: "Churchill Mortgage", src: "/logos/churchillmortgage.png" },
  { name: "YMCA", src: "/logos/YMCA_logo.png" },
  { name: "Cozy Homies", src: "/logos/homies_logo.png" },
];

export function Logos() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-sm text-faint">
          Built for teams that hire for what matters
        </p>
      </div>

      <div className="marquee-viewport mt-8 flex overflow-hidden">
        <div className="marquee-track flex shrink-0 items-center gap-x-14">
          {[...logos, ...logos].map((logo, i) => (
            <img
              key={`${logo.name}-${i}`}
              src={logo.src}
              alt={logo.name}
              aria-hidden={i >= logos.length}
              loading="lazy"
              className="h-7 w-auto max-w-[120px] shrink-0 object-contain opacity-60 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
