import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Menu, X } from "lucide-react";
import { Logo, PillButton } from "./ui";
import { navLinks } from "../data";
import { scrollToTarget, lockScroll } from "../lib/scroll";

const targets: Record<string, string> = {
  Home: "#home",
  Stay: "#stay",
  Dine: "#dine",
  Wellness: "#experiences",
  Experiences: "#experiences",
  Gallery: "#contact",
};

export default function Navbar({ ready }: { ready: boolean }) {
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    gsap.set(bar.current, { yPercent: -120, opacity: 0 });
  }, []);

  useEffect(() => {
    if (!ready) return;
    gsap.to(bar.current, { yPercent: 0, opacity: 1, duration: 1.1, ease: "power3.out", delay: 0.3 });
  }, [ready]);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (!ready) return;
      if (y > last && y > 400) gsap.to(bar.current, { yPercent: -120, duration: 0.5, ease: "power3.out", overwrite: true });
      else gsap.to(bar.current, { yPercent: 0, duration: 0.5, ease: "power3.out", overwrite: true });
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ready]);

  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    if (open) {
      lockScroll(true);
      gsap.set(el, { display: "flex" });
      gsap.fromTo(el, { clipPath: "circle(0% at 92% 4%)" }, { clipPath: "circle(150% at 92% 4%)", duration: 1, ease: "power3.inOut" });
      gsap.fromTo(".m-link", { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: 0.8, ease: "power3.out", delay: 0.35 });
    } else {
      lockScroll(false);
      gsap.to(el, {
        clipPath: "circle(0% at 92% 4%)",
        duration: 0.7,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(el, { display: "none" });
        },
      });
    }
  }, [open]);

  const go = (name: string) => {
    setOpen(false);
    setTimeout(() => scrollToTarget(targets[name]), open ? 500 : 0);
  };

  return (
    <>
      <header
        ref={bar}
        className={`fixed top-0 left-0 z-50 w-full transition-colors duration-500 ${
          scrolled ? "border-b border-white/8 bg-forest-950/80 shadow-[0_12px_40px_-24px_rgba(0,0,0,.8)] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-4 md:px-12 md:py-5">
          <Logo />
          <nav className="hidden items-center gap-9 lg:flex">
            {navLinks.map((l) => (
              <button
                key={l}
                onClick={() => go(l)}
                className="group relative py-1 text-[13px] text-cream/90 transition-colors hover:text-butter"
              >
                {l}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-gold transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-5">
            <PillButton href="#contact" className="hidden !px-5 !py-2.5 sm:inline-flex">
              Book Your Stay
            </PillButton>
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="relative z-[70] text-cream transition-transform hover:scale-110">
              {open ? <X size={26} /> : <Menu size={26} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menu}
        style={{ display: "none" }}
        className="fixed inset-0 z-[60] flex-col items-center justify-center gap-4 bg-forest-900"
      >
        <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 20% 80%, #2f7a4f55, transparent 50%)" }} />
        {navLinks.map((l, i) => (
          <button
            key={l}
            onClick={() => go(l)}
            className="m-link font-display group flex items-baseline gap-4 text-5xl text-butter transition-all hover:translate-x-3 hover:text-gold sm:text-7xl"
          >
            <span className="font-sans text-xs tracking-widest text-gold/70">0{i + 1}</span>
            {l}
          </button>
        ))}
        <div className="m-link mt-8">
          <PillButton href="#contact" onClick={() => setOpen(false)}>
            Book Your Stay
          </PillButton>
        </div>
      </div>
    </>
  );
}
