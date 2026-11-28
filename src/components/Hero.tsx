import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { Leaf as LeafIcon, Flower2, ConciergeBell, Mountain, Play } from "lucide-react";
import { images } from "../data";
import { PillButton, LeafCluster } from "./ui";

const features = [
  { icon: LeafIcon, label: "Eco-Friendly Stay" },
  { icon: Flower2, label: "Wellness & Spa" },
  { icon: ConciergeBell, label: "Farm-to-Table Dining" },
  { icon: Mountain, label: "Nature Experiences" },
];

export default function Hero({ ready, onStory }: { ready: boolean; onStory: () => void }) {
  const root = useRef<HTMLElement>(null);

  const flies = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: 20 + Math.random() * 70,
        size: 2 + Math.random() * 3,
        delay: Math.random() * 4,
        dur: 2.5 + Math.random() * 3,
      })),
    []
  );

  // initial hidden states
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".hl", { yPercent: 115, rotate: 3 });
      gsap.set(".h-fade", { y: 30, opacity: 0 });
      gsap.set(".h-feat", { y: 40, opacity: 0 });
      gsap.set(".h-img", { scale: 1.3 });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.to(".h-img", { scale: 1.08, duration: 2.8, ease: "power3.out" }, 0)
        .to(".hl", { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.14 }, 0.2)
        .to(".h-fade", { y: 0, opacity: 1, duration: 1, stagger: 0.12 }, 0.7)
        .to(".h-feat", { y: 0, opacity: 1, duration: 1, stagger: 0.1 }, 1.1);

      // slow breathing of the sun glow + sway
      gsap.to(".sun-glow", { opacity: 0.9, scale: 1.15, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".leaf-sway", {
        rotation: "+=3",
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.4, from: "random" },
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  // scroll parallax
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".h-bg", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".h-content", {
        yPercent: -12,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "20% top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={root} className="grain relative isolate min-h-[100svh] overflow-hidden bg-forest-950 pb-32 md:pb-40">
      {/* background */}
      <div className="h-bg absolute inset-0 -z-10">
        <img src={images.hero} alt="Elara eco resort pool at twilight" className="h-img h-full w-full object-cover object-[70%_center]" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/70 to-transparent md:via-forest-950/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 via-transparent to-forest-950" />
        <div
          className="sun-glow absolute top-[22%] left-[30%] h-[420px] w-[420px] rounded-full opacity-60 mix-blend-screen"
          style={{ background: "radial-gradient(circle, rgba(255,190,100,.45), transparent 65%)" }}
        />
      </div>

      {/* fireflies */}
      <div className="pointer-events-none absolute inset-0 -z-[5]">
        {flies.map((f) => (
          <span
            key={f.id}
            className="firefly absolute rounded-full bg-butter shadow-[0_0_10px_3px_rgba(251,239,198,.7)]"
            style={{ left: `${f.left}%`, top: `${f.top}%`, width: f.size, height: f.size, animationDelay: `${f.delay}s`, animationDuration: `${f.dur}s` }}
          />
        ))}
      </div>

      <LeafCluster className="-left-10 bottom-24 z-[5] h-[320px] w-[240px] opacity-90 md:bottom-16 md:h-[420px] md:w-[300px]" />

      <div className="pointer-events-none absolute top-32 right-8 hidden items-center gap-4 text-[9px] tracking-[0.28em] text-cream/65 uppercase xl:flex [writing-mode:vertical-rl]">
        <span className="h-20 w-px bg-gradient-to-b from-gold to-transparent" />
        34° 09' N &nbsp; 73° 18' E
      </div>

      <div className="h-content mx-auto flex max-w-[1500px] flex-col px-6 pt-32 md:px-12 md:pt-40">
        <p className="h-fade mb-6 flex items-center gap-3 text-[10px] font-medium tracking-[0.32em] text-cream/90 uppercase">
          <span className="h-px w-8 bg-gold" />
          Nature <span className="mx-2 text-gold">·</span> Comfort <span className="mx-2 text-gold">·</span> Conscious Luxury
        </p>

        <h1 className="font-display text-[clamp(3.6rem,8.7vw,7.8rem)] leading-[0.9] font-medium">
          <span className="block overflow-hidden pb-2">
            <span className="hl block text-butter">A Boutique</span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span className="hl block text-butter">Retreat in</span>
          </span>
          <span className="block overflow-hidden pb-3">
            <span className="hl block text-white italic">Nature</span>
          </span>
        </h1>

        <p className="h-fade mt-6 max-w-sm text-[15px] leading-relaxed text-cream/90">
          A serene eco-resort where luxury meets sustainability, surrounded by mountains, forests and pure air.
        </p>

        <div className="h-fade mt-9 flex flex-wrap items-center gap-6">
          <PillButton href="#stay">Plan Your Escape</PillButton>
          <button onClick={onStory} className="group flex items-center gap-3 text-[13px] font-medium text-cream">
            <span className="relative grid h-11 w-11 place-items-center rounded-full border border-cream/70 transition-all duration-300 group-hover:scale-110 group-hover:bg-butter group-hover:text-forest-950">
              <span className="absolute inset-0 animate-ping rounded-full border border-cream/40" />
              <Play size={14} fill="currentColor" />
            </span>
            Watch the Story
          </button>
        </div>

        <div className="mt-12 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-7 border-t border-white/12 pt-7 md:mt-14 md:grid-cols-4 md:gap-8 md:border-t-0 md:pt-0">
          {features.map(({ icon: Icon, label }) => (
            <div key={label} className="h-feat group flex cursor-default flex-col items-center gap-3 text-center">
              <Icon
                size={30}
                strokeWidth={1.1}
                className="text-butter transition-all duration-500 group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:text-gold"
              />
              <span className="text-[12px] text-cream/90">{label}</span>
            </div>
          ))}
        </div>

        <div className="h-fade absolute right-8 bottom-10 hidden w-[240px] items-end justify-between border-t border-butter/25 pb-3 md:flex lg:right-12">
          <div>
            <p className="text-[9px] tracking-[0.24em] text-cream/60 uppercase">Escape from</p>
            <p className="mt-1 font-display text-3xl text-butter">$149 <span className="font-sans text-[10px] text-cream/60">/ night</span></p>
          </div>
          <div className="mb-1 text-right">
            <p className="text-gold">★★★★★</p>
            <p className="mt-1 text-[9px] tracking-wider text-cream/65">4.9 · 126 REVIEWS</p>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute right-8 bottom-40 hidden items-center gap-3 text-[10px] tracking-[0.3em] text-cream/70 uppercase md:flex [writing-mode:vertical-rl]">
        Scroll
        <span className="relative h-14 w-px overflow-hidden bg-cream/20">
          <span className="absolute inset-x-0 top-0 h-5 animate-[scrollcue_2s_ease-in-out_infinite] bg-gold" />
        </span>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(300%)}}`}</style>
    </section>
  );
}
