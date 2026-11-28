import { useEffect, useRef } from "react";
import gsap from "gsap";
import { X } from "lucide-react";
import { images } from "../data";

export default function StoryModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (open) {
      gsap.set(el, { display: "flex" });
      gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.5 });
      gsap.fromTo(".sm-card", { y: 60, scale: 0.94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.9, ease: "power4.out" });
      gsap.fromTo(".sm-line", { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.8, delay: 0.3, ease: "power3.out" });
    } else {
      gsap.to(el, { opacity: 0, duration: 0.4, onComplete: () => void gsap.set(el, { display: "none" }) });
    }
  }, [open]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  return (
    <div
      ref={root}
      style={{ display: "none" }}
      onClick={onClose}
      className="fixed inset-0 z-[90] items-center justify-center bg-forest-950/90 p-4 backdrop-blur-md"
    >
      <div onClick={(e) => e.stopPropagation()} className="sm-card relative grid max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-forest-900 md:grid-cols-2">
        <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-forest-950/60 text-cream transition-transform hover:rotate-90">
          <X size={18} />
        </button>
        <img src={images.hero} alt="" className="h-56 w-full object-cover md:h-full" />
        <div className="p-8 md:p-10">
          <p className="sm-line mb-3 text-[11px] tracking-[0.3em] text-gold uppercase">Our Story</p>
          <h3 className="sm-line font-display text-4xl text-butter">Born from the valley</h3>
          <p className="sm-line mt-4 text-[14px] leading-relaxed text-cream/80">
            Elara began as a family dream: to build a place where guests could slow down without the earth paying the price. Every villa is built from reclaimed timber and local stone, powered by the sun, and cooled by the mountain wind.
          </p>
          <p className="sm-line mt-3 text-[14px] leading-relaxed text-cream/80">
            Today we grow our own produce, protect 40 hectares of native forest, and invite you to wake up to the sound of birds, not alarms.
          </p>
        </div>
      </div>
    </div>
  );
}
