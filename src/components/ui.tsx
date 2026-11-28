import { useRef, type ReactNode, type MouseEvent } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { cn } from "../utils/cn";

/* ---------- Logo ---------- */
export function Logo({ className }: { className?: string }) {
  return (
    <a href="#home" className={cn("flex items-center gap-3 text-butter", className)} aria-label="Elara Eco Resort">
      <svg width="38" height="42" viewBox="0 0 38 42" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M4 40V17C4 8 10.5 2 19 2s15 6 15 15v23z" />
        <path d="M10 40V18c0-5.5 4-9.5 9-9.5s9 4 9 9.5v22" />
        <path d="M19 8.5V40M19 24l-5-5M19 30l-6-6M19 24l5-5M19 30l6-6" />
      </svg>
      <span className="leading-none">
        <span className="font-display block text-[26px] font-medium tracking-wide">ELARA</span>
        <span className="mt-1 block text-[8px] tracking-[0.35em] opacity-80">ECO RESORT</span>
      </span>
    </a>
  );
}

/* ---------- Leaves ---------- */
export function Leaf({
  className,
  from = "#2f7a4f",
  to = "#0c3a27",
}: {
  className?: string;
  from?: string;
  to?: string;
}) {
  const id = useRef(`g${Math.random().toString(36).slice(2, 8)}`).current;
  return (
    <svg viewBox="0 0 200 420" className={className} fill="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <path d="M100 0C190 90 205 260 100 420 -5 260 10 90 100 0Z" fill={`url(#${id})`} />
      <path d="M100 20V410" stroke="rgba(255,255,255,.28)" strokeWidth="2" />
      {[70, 120, 170, 220, 270, 320].map((y) => (
        <g key={y} stroke="rgba(255,255,255,.14)" strokeWidth="1.5">
          <path d={`M100 ${y}Q70 ${y - 25} 38 ${y - 50}`} />
          <path d={`M100 ${y}Q130 ${y - 25} 162 ${y - 50}`} />
        </g>
      ))}
    </svg>
  );
}

export function LeafCluster({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <div className={cn("pointer-events-none absolute", className)} style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <div className="relative h-full w-full">
        <Leaf className="leaf-sway absolute bottom-0 left-0 h-full origin-bottom rotate-[-18deg]" />
        <Leaf
          className="leaf-sway absolute bottom-0 left-[28%] h-[82%] origin-bottom rotate-[18deg]"
          from="#3f9060"
          to="#0f4a33"
        />
        <Leaf
          className="leaf-sway absolute bottom-0 left-[8%] h-[64%] origin-bottom rotate-[-52deg]"
          from="#287048"
          to="#0a3322"
        />
      </div>
    </div>
  );
}

/* ---------- Organic wave edge ---------- */
export function Wave({
  color,
  className,
  flip,
}: {
  color: string;
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute left-0 w-full", className)}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
      aria-hidden
    >
      <path
        className="wave-path"
        fill={color}
        d="M0 70C200 10 380 20 560 62S930 115 1130 60 1340 25 1440 55V121H0Z"
      />
    </svg>
  );
}

/* ---------- Magnetic pill button ---------- */
export function PillButton({
  children,
  variant = "butter",
  className,
  onClick,
  type = "button",
  href,
  arrow = true,
}: {
  children: ReactNode;
  variant?: "butter" | "gold" | "ghost-dark";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  href?: string;
  arrow?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);

  const move = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      x: (e.clientX - (r.left + r.width / 2)) * 0.25,
      y: (e.clientY - (r.top + r.height / 2)) * 0.35,
      duration: 0.4,
      ease: "power3.out",
    });
  };
  const leave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" });

  const styles = cn(
    "group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3 text-[13px] font-semibold whitespace-nowrap transition-shadow duration-300",
    variant === "butter" && "bg-butter text-forest-950 hover:shadow-[0_10px_40px_-10px_rgba(251,239,198,.7)]",
    variant === "gold" && "bg-gold text-forest-950 hover:shadow-[0_10px_40px_-10px_rgba(217,184,120,.8)]",
    variant === "ghost-dark" && "border border-forest-900/40 text-forest-900",
    className
  );

  const inner = (
    <>
      <span className="absolute inset-0 -translate-x-full bg-white/50 skew-x-12 transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative">{children}</span>
      {arrow && <ArrowRight size={15} className="relative transition-transform duration-300 group-hover:translate-x-1.5" />}
    </>
  );

  if (href)
    return (
      <a
        ref={(n) => {
          ref.current = n;
        }}
        href={href}
        onMouseMove={move}
        onMouseLeave={leave}
        className={styles}
      >
        {inner}
      </a>
    );
  return (
    <button
      ref={(n) => {
        ref.current = n;
      }}
      type={type}
      onClick={onClick}
      onMouseMove={move}
      onMouseLeave={leave}
      className={styles}
    >
      {inner}
    </button>
  );
}

/* ---------- Section label ---------- */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p data-reveal className={cn("mb-4 text-[11px] font-medium tracking-[0.3em] uppercase", className)}>
      {children}
    </p>
  );
}
