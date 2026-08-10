import {
  BookOpen,
  Compass,
  FileText,
  Zap,
  LayoutGrid,
  Mic,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Target,
  Users,
  ListChecks,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { useT } from "@/i18n";

const FRICTION_ICONS = [LayoutGrid, Compass, FileText, Users, Settings];
const SOLUTION_ICONS = [Mic, Target, SlidersHorizontal, BookOpen, ListChecks, Sparkles];


function Card({
  icon: Icon,
  title,
  body,
  tone,
  offset,
}: {
  icon: typeof Mic;
  title: string;
  body: string;
  tone: "friction" | "solution";
  offset: boolean;
}) {
  return (
    <div
      className={`group flex items-start gap-3.5 rounded-3xl bg-glass p-4 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] ${
        offset ? "md:ml-8" : ""
      } ${tone === "friction" ? "opacity-80 hover:opacity-100" : "shadow-[var(--shadow-soft)]"}`}
    >
      <span
        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-transform duration-500 group-hover:scale-110"
        style={{
          background: tone === "solution" ? "var(--gradient-hero)" : "var(--gradient-sky)",
          opacity: tone === "solution" ? 1 : 0.55,
        }}
        aria-hidden
      >
        <Icon
          className={`h-4 w-4 ${tone === "solution" ? "text-primary-foreground" : "text-foreground/70"}`}
        />
      </span>
      <span className="min-w-0">
        <span className="block font-display text-[0.95rem] font-semibold leading-snug">{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{body}</span>
      </span>
    </div>
  );
}

export function WhyNavi() {
  const t = useT().why;
  const FRICTION = t.friction.map((f, i) => ({ ...f, icon: FRICTION_ICONS[i]! }));
  const SOLUTION = t.solution.map((f, i) => ({ ...f, icon: SOLUTION_ICONS[i]! }));
  return (
    <div>
      <Reveal>
        <div className="text-center">
          <span className="gradient-ring inline-flex items-center gap-2 rounded-full bg-glass px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary backdrop-blur">
            <Zap className="h-3.5 w-3.5" /> {t.eyebrow}
          </span>
          <h2 className="mx-auto mt-6 max-w-3xl text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.03]">
            {t.titleA}{" "}
            <span className="text-gradient">{t.titleB}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            {t.lede}
          </p>
        </div>
      </Reveal>

      <div className="relative mt-16 grid gap-10 md:grid-cols-2 md:gap-12">
        <div
          className="absolute left-1/2 top-0 hidden h-full w-px md:block"
          style={{ backgroundImage: "var(--gradient-hero)", opacity: 0.25 }}
          aria-hidden
        />

        <div>
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-muted-foreground/40" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                {t.frictionLabel}
              </span>
            </div>
          </Reveal>
          <div className="space-y-5">
            {FRICTION.map((f, i) => (
              <Reveal key={f.title} delay={i * 80}>
                <Card {...f} tone="friction" offset={i % 2 === 1} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="md:pt-14">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8" style={{ backgroundImage: "var(--gradient-hero)" }} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
                {t.solutionLabel}
              </span>
            </div>
          </Reveal>
          <div className="space-y-5">
            {SOLUTION.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <Card {...s} tone="solution" offset={i % 2 === 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
