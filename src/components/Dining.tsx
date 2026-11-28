import { images } from "../data";
import { Eyebrow, LeafCluster, PillButton, Wave } from "./ui";

const stats = [
  { n: "92%", l: "Locally sourced" },
  { n: "40+", l: "Organic garden herbs" },
  { n: "0", l: "Single-use plastic" },
];

export default function Dining() {
  return (
    <section id="dine" className="relative isolate min-h-[600px] bg-forest-900 py-24 md:py-32">
      <Wave color="#0a2c23" className="-top-[59px] h-[60px] md:-top-[99px] md:h-[100px]" />

      {/* plate image */}
      <div
        className="absolute inset-y-0 right-0 -z-10 w-full overflow-hidden md:w-[72%]"
        style={{ maskImage: "linear-gradient(to right, transparent 0%, black 45%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 45%)" }}
      >
        <img data-parallax src={images.dining} alt="Grilled salmon with edible flowers" className="h-full w-full scale-125 object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900 via-forest-900/60 to-forest-900/10 md:via-transparent md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 via-transparent to-forest-900/40" />
      </div>

      <LeafCluster className="-bottom-4 -left-12 z-0 h-[220px] w-[180px] md:h-[300px] md:w-[240px]" />

      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div className="max-w-md md:ml-[6%]">
          <Eyebrow className="text-cream/80">Dine</Eyebrow>
          <h2 data-split className="font-display text-5xl leading-[1.02] font-medium text-butter md:text-6xl">
            Farm-to-Table Cuisine
          </h2>
          <p data-reveal className="mt-5 max-w-xs text-[15px] leading-relaxed text-cream/85">
            Seasonal, locally sourced ingredients crafted into unforgettable dining experiences.
          </p>
          <div data-reveal className="mt-8">
            <PillButton>Explore Our Menu</PillButton>
          </div>

          <div data-reveal-group className="mt-14 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {stats.map((s) => (
              <div key={s.l}>
                <div className="font-display text-4xl text-gold">{s.n}</div>
                <div className="mt-1 text-[11px] leading-snug text-cream/70">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
