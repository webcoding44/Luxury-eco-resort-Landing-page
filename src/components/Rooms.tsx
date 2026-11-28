import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { images, rooms as baseRooms } from "../data";
import { Eyebrow, LeafCluster, Wave } from "./ui";

const rooms = [
  ...baseRooms,
  { name: "Spa Cabin", price: 279, img: images.spa },
  { name: "Sunrise Lodge", price: 459, img: images.roomMain },
];

export default function Rooms() {
  const track = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState(0);

  const next = () => {
    const el = track.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + 190, behavior: "smooth" });
    setRot((r) => r + 360);
  };

  return (
    <section id="stay" className="relative isolate bg-cream pt-6 pb-20 text-forest-900 md:pb-28">
      <Wave color="#efe7d6" className="-top-[59px] h-[60px] md:-top-[99px] md:h-[100px]" />
      <div className="topo pointer-events-none absolute top-0 right-0 h-[420px] w-[520px] opacity-70" />

      <div className="mx-auto grid max-w-[1500px] items-center gap-12 px-6 md:px-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        {/* image composition */}
        <div className="relative -mx-6 h-[420px] md:-mx-12 md:h-[560px] lg:h-[540px]">
          <div data-clip className="absolute top-0 left-0 h-[88%] w-[84%] overflow-hidden rounded-tr-[180px] rounded-br-[40px] shadow-2xl shadow-forest-950/20 md:rounded-tr-[260px]">
            <img data-parallax src={images.roomMain} alt="Glass-walled bedroom with forest view" className="h-full w-full scale-125 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-900/20 to-transparent" />
          </div>
          <div data-clip className="group absolute right-[4%] bottom-0 h-[62%] w-[40%] overflow-hidden rounded-t-full border-[8px] border-cream shadow-2xl shadow-forest-950/30 md:right-[6%] lg:right-[2%]">
            <img src={images.spa} alt="Candlelit spa bath" className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-110" />
          </div>
          <LeafCluster className="-top-6 -left-6 h-[260px] w-[170px] md:-left-10 md:h-[320px] md:w-[210px]" />
        </div>

        {/* copy + slider */}
        <div className="relative z-10 min-w-0 lg:pl-6">
          <Eyebrow className="text-forest-800/70">Stay</Eyebrow>
          <h2 data-split className="font-display text-5xl leading-none font-medium md:text-6xl">
            Rooms &amp; Suites
          </h2>
          <p data-reveal className="mt-5 max-w-sm text-[15px] leading-relaxed text-forest-900/75">
            Thoughtfully designed spaces with natural materials, modern comfort, and breathtaking views.
          </p>

          <div className="mt-9 flex items-center gap-4">
            <div ref={track} className="no-scrollbar flex min-w-0 flex-1 gap-4 overflow-x-auto pb-3">
              {rooms.map((r) => (
                <article key={r.name} data-reveal className="group w-[158px] shrink-0 cursor-pointer md:w-[176px]">
                  <div className="relative aspect-[1.1] overflow-hidden rounded-2xl shadow-lg shadow-forest-950/15 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-xl">
                    <img src={r.img} alt={r.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>
                  <h3 className="mt-3 text-[14px] font-semibold">{r.name}</h3>
                  <p className="text-[12px] text-forest-900/60">from ${r.price} / night</p>
                </article>
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next rooms"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-forest-900/50 transition-colors duration-300 hover:bg-forest-900 hover:text-butter"
            >
              <ArrowRight size={18} style={{ transform: `rotate(${rot}deg)`, transition: "transform .8s cubic-bezier(.2,.8,.2,1)" }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
