import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initSmoothScroll, lockScroll } from "./lib/scroll";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Rooms from "./components/Rooms";
import Dining from "./components/Dining";
import Experiences from "./components/Experiences";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import StoryModal from "./components/StoryModal";

gsap.registerPlugin(ScrollTrigger);

function useScrollAnimations() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // split headings into masked words
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        if (!el.querySelector(".w")) {
          const words = (el.textContent || "").trim().split(/\s+/);
          el.innerHTML = words
            .map((w) => `<span style="display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.12em"><span class="w" style="display:inline-block">${w}</span></span>`)
            .join(" ");
        }
        gsap.set(el.querySelectorAll(".w"), { yPercent: 115, rotate: 5, transformOrigin: "left bottom" });
        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: () =>
            gsap.to(el.querySelectorAll(".w"), { yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.09, ease: "power4.out" }),
        });
      });

      // fade-up reveals, staggered when they enter together
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      gsap.set(items, { opacity: 0, y: 45, scale: 0.985 });
      ScrollTrigger.batch(items, {
        start: "top 92%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, scale: 1, duration: 1.1, stagger: 0.12, ease: "power3.out", overwrite: true }),
      });

      // grouped children
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((g) => {
        gsap.from(g.children, {
          opacity: 0,
          y: 30,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: g, start: "top 90%", once: true },
        });
      });

      // clip-path image reveals
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.6,
            ease: "power4.inOut",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );
      });

      // parallax images
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      // organic wave edges gently rising into place
      gsap.utils.toArray<SVGElement>(".wave-path").forEach((p) => {
        gsap.fromTo(
          p,
          { yPercent: 40 },
          { yPercent: 0, ease: "none", scrollTrigger: { trigger: p.closest("section,footer"), start: "top bottom", end: "top 40%", scrub: true } }
        );
      });

      // leaves sway (for those outside hero)
      gsap.to(".leaf-sway", {
        rotation: "+=2.5",
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.35, from: "random" },
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = setTimeout(refresh, 1200);
    return () => {
      window.removeEventListener("load", refresh);
      clearTimeout(t);
      ctx.revert();
    };
  }, []);
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [story, setStory] = useState(false);
  const progress = useRef<HTMLDivElement>(null);

  useScrollAnimations();

  useEffect(() => {
    initSmoothScroll();
    lockScroll(true);
    window.scrollTo(0, 0);
    gsap.to(progress.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
    });
  }, []);

  useEffect(() => {
    lockScroll(story);
  }, [story]);

  return (
    <div className="relative bg-forest-950">
      <div ref={progress} className="fixed top-0 left-0 z-[80] h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-gold to-butter" />
      <Loader onReveal={() => setReady(true)} onDone={() => lockScroll(false)} />
      <Navbar ready={ready} />
      <main>
        <Hero ready={ready} onStory={() => setStory(true)} />
        <Rooms />
        <Dining />
        <Experiences />
        <Newsletter />
      </main>
      <Footer />
      <StoryModal open={story} onClose={() => setStory(false)} />
    </div>
  );
}
