import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Logo } from "./ui";

export default function Loader({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { v: 0 };
      const tl = gsap.timeline();
      tl.from(".ld-logo", { y: 30, opacity: 0, duration: 0.9, ease: "power3.out" })
        .to(
          counter,
          {
            v: 100,
            duration: 1.8,
            ease: "power2.inOut",
            onUpdate: () => {
              if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0.2
        )
        .to(bar.current, { scaleX: 1, duration: 1.8, ease: "power2.inOut" }, 0.2)
        .to(".ld-inner", { y: -30, opacity: 0, duration: 0.5, ease: "power2.in" })
        .add(onReveal, "-=0.1")
        .to(root.current, { yPercent: -100, duration: 1.2, ease: "power4.inOut" }, "<")
        .to(".ld-curve", { scaleY: 0, duration: 1.2, ease: "power4.inOut" }, "<")
        .set(root.current, { display: "none" })
        .add(onDone);
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={root} className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-950">
      <div className="ld-inner flex flex-col items-center gap-10">
        <Logo className="ld-logo pointer-events-none scale-125" />
        <div className="w-56">
          <div className="h-px w-full bg-white/10">
            <div ref={bar} className="h-full origin-left scale-x-0 bg-gold" />
          </div>
          <div className="mt-3 flex justify-between text-[10px] tracking-[0.3em] text-cream/60 uppercase">
            <span>Awakening nature</span>
            <span ref={num}>000</span>
          </div>
        </div>
      </div>
      <svg
        className="ld-curve absolute top-full left-0 h-24 w-full origin-top"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
      >
        <path d="M0 0H1440V0C1100 100 340 100 0 0Z" fill="#06201a" />
      </svg>
    </div>
  );
}
