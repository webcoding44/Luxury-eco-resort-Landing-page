import { useState, type FormEvent } from "react";
import gsap from "gsap";
import { Check } from "lucide-react";
import { images } from "../data";
import { PillButton } from "./ui";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      gsap.fromTo(".nl-input", { x: -8 }, { x: 0, duration: 0.6, ease: "elastic.out(1,0.2)" });
      return;
    }
    setDone(true);
  };

  return (
    <section id="contact" className="relative isolate bg-cream px-4 pt-10 pb-24 md:px-8">
      <div
        data-reveal
        className="relative mx-auto grid max-w-[1400px] items-center gap-8 overflow-hidden rounded-3xl bg-forest-900 p-8 md:grid-cols-[1.1fr_1fr_1.2fr] md:p-0 md:pr-10"
      >
        <div className="absolute inset-y-0 left-0 w-full overflow-hidden md:w-[38%]">
          <img data-parallax src={images.sunrise} alt="" className="h-full w-full scale-125 object-cover opacity-70 md:opacity-100" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-forest-900/50 to-forest-900 md:via-forest-900/20" />
          <div className="absolute inset-0 bg-forest-900/60 md:hidden" />
        </div>

        <div className="hidden md:block" />

        <div className="relative md:py-12">
          <h3 className="font-display text-4xl font-medium text-butter md:text-[2.6rem]">Be the First to Know</h3>
          <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-cream/80">
            Get exclusive offers, seasonal packages, and wellness retreats delivered to your inbox.
          </p>
        </div>

        <form onSubmit={submit} className="relative md:py-12">
          {done ? (
            <div className="flex items-center gap-3 rounded-full bg-cream/95 px-6 py-4 text-sm font-medium text-forest-900">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-gold">
                <Check size={15} />
              </span>
              Welcome to the Elara family — see you in nature.
            </div>
          ) : (
            <div className="nl-input flex items-center rounded-full bg-cream p-1.5 pl-6 shadow-lg">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="min-w-0 flex-1 bg-transparent text-[13px] text-forest-900 outline-none placeholder:text-forest-900/50"
              />
              <PillButton type="submit" variant="gold" className="!px-5 !py-3">
                Subscribe
              </PillButton>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
