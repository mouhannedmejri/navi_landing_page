import { ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { useT } from "@/i18n";

/** Closing CTA with a pointer-tracked glow and a magnetic button. */
export function CtaSection() {
  const t = useT().cta;
  const ref = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLAnchorElement>(null);
  const [pull, setPull] = useState({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--gx", `${e.clientX - r.left}px`);
        el.style.setProperty("--gy", `${e.clientY - r.top}px`);
        const b = btn.current?.getBoundingClientRect();
        if (b) {
          const dx = e.clientX - (b.left + b.width / 2);
          const dy = e.clientY - (b.top + b.height / 2);
          const dist = Math.hypot(dx, dy);
          const strength = Math.max(0, 1 - dist / 320);
          setPull({ x: dx * 0.18 * strength, y: dy * 0.18 * strength });
        }
      }}
      onPointerLeave={() => setPull({ x: 0, y: 0 })}
      className="grain relative overflow-hidden rounded-[2.25rem] p-10 text-primary-foreground shadow-[var(--shadow-lift)] md:p-16"
      style={{ backgroundImage: "var(--gradient-hero)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(340px circle at var(--gx, 70%) var(--gy, 20%), oklch(1 0 0 / 0.28), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="spin-slow pointer-events-none absolute -right-24 -top-32 h-[26rem] w-[26rem] rounded-full opacity-30 blur-2xl"
        style={{ background: "var(--gradient-aurora)" }}
      />

      <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary-foreground/70">
            {t.eyebrow}
          </p>
          <h2 className="mt-4 max-w-xl text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.02]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-lg text-primary-foreground/80">
            {t.body}
          </p>
        </div>

        <a
          ref={btn}
          href="#top"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-card px-8 py-4 font-display text-base font-semibold text-primary shadow-[0_20px_50px_-20px_oklch(0.2_0.05_270/0.6)] transition-transform duration-200 ease-out"
          style={{ transform: `translate3d(${pull.x}px, ${pull.y}px, 0)` }}
        >
          {t.button}
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
