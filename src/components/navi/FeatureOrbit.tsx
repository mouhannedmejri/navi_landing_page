import { useEffect, useState } from "react";
import {
  Gamepad2,
  Globe,
  MessageCircle,
  Mic,
  ScanLine,
  Volume2,
  type LucideIcon,
} from "lucide-react";
import { NaviOrb } from "./NaviOrb";
import { useT } from "@/i18n";

const ICONS = [Globe, Mic, MessageCircle, ScanLine, Volume2, Gamepad2];

type Feature = {
  icon: LucideIcon;
  title: string;
  body: string;
  cue: string;
};


/** Radial selector: features orbit the Navi orb instead of sitting in a card grid. */
export function FeatureOrbit() {
  const t = useT().features;
  const FEATURES: Feature[] = t.items.map((f, i) => ({ ...f, icon: ICONS[i]! }));
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setActive((a) => (a + 1) % 6), 3800);
    return () => clearInterval(id);
  }, [auto]);

  const current = FEATURES[active]!;

  return (
    <div
      className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]"
      onPointerEnter={() => setAuto(false)}
      onPointerLeave={() => setAuto(true)}
    >
      {/* orbit */}
      <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
        <div
          className="spin-slow absolute inset-6 rounded-full opacity-25 blur-2xl"
          style={{ background: "var(--gradient-aurora)" }}
        />
        <div className="absolute inset-8 rounded-full border border-glass-border" />
        <div className="absolute inset-[22%] rounded-full border border-glass-border" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <NaviOrb size={128} listening />
        </div>

        {FEATURES.map((f, i) => {
          const angle = (i / FEATURES.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(angle) * 42;
          const y = 50 + Math.sin(angle) * 42;
          const isActive = i === active;
          return (
            <button
              key={f.title}
              onClick={() => setActive(i)}
              aria-pressed={isActive}
              aria-label={f.title}
              className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl transition-all duration-500"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: isActive ? 68 : 56,
                height: isActive ? 68 : 56,
                backgroundImage: isActive ? "var(--gradient-hero)" : undefined,
                background: isActive ? undefined : "var(--glass)",
                border: isActive ? "none" : "1px solid var(--glass-border)",
                boxShadow: isActive ? "var(--shadow-glow)" : "var(--shadow-soft)",
                backdropFilter: "blur(16px)",
              }}
            >
              <f.icon
                className={`transition-all duration-500 ${isActive ? "h-6 w-6 text-primary-foreground" : "h-5 w-5 text-secondary"}`}
              />
            </button>
          );
        })}
      </div>

      {/* detail panel */}
      <div className="gradient-ring relative overflow-hidden rounded-[2rem] bg-glass p-8 shadow-[var(--shadow-soft)] backdrop-blur-xl md:p-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
          {String(active + 1).padStart(2, "0")} / {String(FEATURES.length).padStart(2, "0")}
        </p>
        <h3 key={current.title} className="mt-4 font-display text-3xl leading-tight md:text-4xl">
          {current.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{current.body}</p>

        <div className="mt-8 flex items-center gap-3 rounded-2xl bg-background/40 px-4 py-3">
          <span className="flex h-8 items-end gap-[3px]">
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className="w-[3px] rounded-full"
                style={{
                  height: `${25 + Math.abs(Math.sin(i * 1.4 + active)) * 70}%`,
                  backgroundImage: "var(--gradient-hero)",
                }}
              />
            ))}
          </span>
          <span className="text-sm font-medium text-secondary">{current.cue}</span>
        </div>

        <div className="mt-8 flex gap-1.5">
          {FEATURES.map((f, i) => (
            <button
              key={f.title}
              onClick={() => setActive(i)}
              aria-label={`${t.showLabel} ${f.title}`}
              className="h-1 flex-1 overflow-hidden rounded-full bg-foreground/10"
            >
              <span
                className="block h-full rounded-full transition-all duration-500"
                style={{
                  width: i === active ? "100%" : "0%",
                  backgroundImage: "var(--gradient-hero)",
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
