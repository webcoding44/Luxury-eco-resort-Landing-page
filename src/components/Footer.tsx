import { MapPin, Phone, Mail } from "lucide-react";
import { Leaf, Logo, Wave } from "./ui";

const Social = ({ d, label }: { d: string; label: string }) => (
  <a
    href="#home"
    aria-label={label}
    className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-cream/80 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-gold hover:text-forest-950"
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d={d} />
    </svg>
  </a>
);

const cols = [
  { title: "Explore", links: ["Rooms & Suites", "Dining", "Wellness", "Experiences"] },
  { title: "About", links: ["Our Story", "Sustainability", "Careers", "Contact"] },
];

export default function Footer() {
  return (
    <footer className="relative isolate bg-forest-950 pt-16 text-cream">
      <Wave color="#06201a" className="-top-[59px] h-[60px] md:-top-[79px] md:h-[80px]" />
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Leaf className="leaf-sway absolute -right-4 -bottom-10 h-[260px] rotate-[35deg] opacity-70" from="#2f7a4f" to="#0c3a27" />
        <Leaf className="leaf-sway absolute right-16 -bottom-16 h-[200px] -rotate-[10deg] opacity-50" from="#3f9060" to="#0f4a33" />
      </div>

      <div className="mx-auto grid max-w-[1500px] gap-12 px-6 md:px-12 lg:grid-cols-[1.2fr_0.7fr_0.7fr_1.2fr]">
        <div data-reveal>
          <Logo />
          <p className="mt-6 max-w-[15rem] text-[12px] leading-relaxed text-cream/75">
            A luxury eco-resort for those who seek comfort, nature and meaningful experiences.
          </p>
          <div className="mt-6 flex gap-3">
            <Social label="Instagram" d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.5 6a1 1 0 110 2 1 1 0 010-2z" />
            <Social label="Facebook" d="M13.5 22v-8.5h2.9l.5-3.4h-3.4V8c0-1 .3-1.7 1.7-1.7H17V3.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.500-4.200 4.300v2.600H7.500v3.400h2.800V22h3.200z" />
            <Social label="YouTube" d="M21.600 7.200a2.500 2.500 0 00-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 002.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 001.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 001.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z" />
            <Social label="Pinterest" d="M12 2a10 10 0 00-3.600 19.300c-.1-.8-.2-2 0-2.900l1.200-5s-.3-.6-.3-1.500c0-1.400.8-2.400 1.800-2.400.9 0 1.300.6 1.300 1.400 0 .9-.5 2.100-.8 3.300-.2 1 .5 1.800 1.500 1.800 1.800 0 3.200-1.900 3.200-4.600 0-2.400-1.700-4.100-4.200-4.100-2.900 0-4.600 2.200-4.600 4.400 0 .9.300 1.800.8 2.300l-.3 1.200c-.1.200-.2.300-.4.200-1.200-.6-2-2.400-2-3.900 0-3.200 2.300-6.100 6.700-6.100 3.500 0 6.200 2.500 6.200 5.800 0 3.500-2.200 6.300-5.200 6.300-1 0-2-.5-2.300-1.100l-.6 2.400c-.2.900-.8 2-1.200 2.600A10 10 0 1012 2z" />
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title} data-reveal>
            <h4 className="mb-5 text-[13px] font-semibold text-butter">{c.title}</h4>
            <ul className="space-y-3 text-[12px] text-cream/75">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#home" className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-gold">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div data-reveal>
          <h4 className="mb-5 text-[13px] font-semibold text-butter">Stay Connected</h4>
          <ul className="space-y-3 text-[12px] text-cream/75">
            <li className="flex items-center gap-3"><MapPin size={14} className="text-gold" /> Elara Eco Resort, Hill Valley, Pakistan</li>
            <li className="flex items-center gap-3"><Phone size={14} className="text-gold" /> +92 300 123 4567</li>
            <li className="flex items-center gap-3"><Mail size={14} className="text-gold" /> hello@elararesort.com</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-[1500px] px-6 md:px-12">
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-[11px] text-cream/60 sm:flex-row sm:items-center">
          <p>© 2026 Elara Eco Resort. All Rights Reserved.</p>
          <div className="relative z-10 flex gap-8">
            <a href="#home" className="hover:text-gold">Privacy Policy</a>
            <a href="#home" className="hover:text-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
