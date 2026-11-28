import { useRef, type MouseEvent } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { experiences } from "../data";
import { Eyebrow, Wave } from "./ui";

function Card({ name, img }: { name: string; img: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, { rotateY: px * 12, rotateX: -py * 12, y: -8, duration: 0.5, ease: "power2.out", transformPerspective: 800 });
    gsap.to(el.querySelector("img"), { x: -px * 16, y: -py * 16, duration: 0.6, ease: "power2.out" });
  };
  const leave = () => {
    const el = ref.current!;
    gsap.to(el, { rotateY: 0, rotateX: 0, y: 0, duration: 0.8, ease: "elastic.out(1,0.5)" });
    gsap.to(el.querySelector("img"), { x: 0, y: 0, duration: 0.8, ease: "power3.out" });
  };
  return (
    <div data-reveal>
      <div
        ref={ref}
        onMouseMove={move}
        onMouseLeave={leave}
        className="group relative aspect-[3/3.7] cursor-pointer overflow-hidden rounded-[1.25rem] border border-forest-900/20 bg-forest-900 shadow-[0_20px_50px_-30px_rgba(6,32,26,.8)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-25px_rgba(6,32,26,.65)]"
      >
        <img src={img} alt={name} loading="lazy" className="absolute inset-0 h-full w-full scale-[1.15] object-cover transition-[filter] duration-700 group-hover:brightness-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-[13px] font-medium text-butter">
          {name}
          <ArrowRight size={15} className="-rotate-45 transition-transform duration-500 group-hover:rotate-0" />
        </div>
      </div>
    </div>
  );
}

export default function Experiences() {
  return (
    <section id="experiences" className="relative isolate bg-cream pt-20 pb-6 text-forest-900 md:pt-24">
      <Wave color="#efe7d6" className="-top-[59px] h-[60px] md:-top-[99px] md:h-[100px]" />
      <div className="topo pointer-events-none absolute bottom-0 left-0 h-[360px] w-[480px] opacity-60" />

      <div className="mx-auto grid max-w-[1500px] items-center gap-10 px-6 md:px-12 lg:grid-cols-[320px_1fr] lg:gap-14">
        <div className="lg:pl-[8%]">
          <Eyebrow className="text-forest-800/70">Experiences</Eyebrow>
          <h2 data-split className="font-display text-5xl leading-[1.02] font-medium md:text-6xl">
            More Than a Stay
          </h2>
          <p data-reveal className="mt-5 max-w-[16rem] text-[14px] leading-relaxed text-forest-900/75">
            Reconnect with nature through curated experiences designed for mind, body and soul.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {experiences.map((e) => (
            <Card key={e.name} {...e} />
          ))}
        </div>
      </div>
    </section>
  );
}
