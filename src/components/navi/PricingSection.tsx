import { useRef, useState } from "react";
import { Check, Sparkles, Zap, Globe, Smartphone, type LucideIcon } from "lucide-react";
import { useT } from "@/i18n";

type Tier = {
  id: string;
  name: string;
  tagline: string;
  features: string[];
  cta: string;
  icon: LucideIcon;
  highlight: boolean;
};


function TierCard({ tier, freeLabel }: { tier: Tier; freeLabel: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const Icon = tier.icon;

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        setGlow({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
      className={`group relative flex flex-col overflow-hidden rounded-[2rem] border p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 ${
        tier.highlight
          ? "border-secondary/40 bg-gradient-to-b from-secondary/10 to-card shadow-[var(--shadow-lift)]"
          : "border-foreground/10 bg-glass shadow-[var(--shadow-soft)] hover:border-secondary/30"
      }`}
    >
      {/* cursor glow */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            tier.highlight
              ? `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, oklch(0.75 0.14 250 / 0.18), transparent 70%)`
              : `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, oklch(0.7 0.1 250 / 0.12), transparent 70%)`,
        }}
      />

      <div className="relative">
        <span
          className={`gradient-ring inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] ${
            tier.highlight ? "bg-secondary/15 text-secondary" : "bg-glass text-muted-foreground"
          }`}
        >
          <Icon className="h-3.5 w-3.5" />
          {tier.name}
        </span>

        <p className="mt-5 font-display text-3xl font-semibold">{tier.name}</p>
        <p className="mt-2 text-sm text-muted-foreground">{tier.tagline}</p>

        <div className="mt-8 flex items-baseline gap-2">
          <span className="font-display text-4xl font-semibold">
            {tier.highlight ? "$" : freeLabel}
          </span>
        </div>

        <ul className="mt-8 flex-1 space-y-3">
          {tier.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm">
              <span
                className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                  tier.highlight ? "bg-secondary/15 text-secondary" : "bg-glass text-muted-foreground"
                }`}
              >
                <Check className="h-3 w-3" />
              </span>
              <span className="text-foreground/90">{f}</span>
            </li>
          ))}
        </ul>

        <a
          href="#top"
          className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-display text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
            tier.highlight
              ? "bg-primary text-primary-foreground shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)]"
              : "bg-glass text-foreground hover:bg-secondary/10 hover:text-secondary"
          }`}
        >
          {tier.cta}
          <Zap className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

export function PricingSection() {
  const t = useT().pricing;
  const TIERS: Tier[] = t.tiers.map((tier, i) => ({
    ...tier,
    features: [...tier.features],
    icon: i === 0 ? Globe : Sparkles,
    highlight: i === 1,
  }));
  return (
    <div>
      <div className="text-center">
        <span className="gradient-ring inline-flex items-center gap-2 rounded-full bg-glass px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary backdrop-blur">
          <Smartphone className="h-3.5 w-3.5" /> {t.eyebrow}
        </span>
        <h2 className="mx-auto mt-6 max-w-2xl text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.03]">
          {t.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          {t.lede}
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {TIERS.map((tier) => (
          <TierCard key={tier.id} tier={tier} freeLabel={t.free} />
        ))}
      </div>
    </div>
  );
}
