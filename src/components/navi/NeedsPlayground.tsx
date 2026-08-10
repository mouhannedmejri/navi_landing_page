import { useEffect, useRef, useState } from "react";
import {
  Brain,
  Eye,
  Hand,
  Volume2,
  Sparkles,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Lock,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import { useT } from "@/i18n";

const ADAPT_ICONS: LucideIcon[] = [Hand, Eye, Volume2, Brain];

/* ------------------------------------------------------------------ *
 *  ADAPTATIONS — each one is a toggle the visitor can stack.
 *  Every toggle rebuilds the simulated webpage on the right.
 * ------------------------------------------------------------------ */
type Adaptation = {
  id: string;
  icon: LucideIcon;
  label: string;
  note: string;
};



export function NeedsPlayground() {
  const t = useT().simulator;
  const P = t.page;
  const ADAPTATIONS: Adaptation[] = t.adaptations.map((a, i) => ({ ...a, icon: ADAPT_ICONS[i]! }));
  const [on, setOn] = useState<string[]>(["motor"]);
  const [rewriting, setRewriting] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const has = (id: string) => on.includes(id);

  const toggle = (id: string) => {
    setOn((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    setRewriting(true);
  };

  useEffect(() => {
    if (!rewriting) return;
    timer.current = setTimeout(() => setRewriting(false), 620);
    return () => clearTimeout(timer.current);
  }, [rewriting, on]);

  /* derived presentation values */
  const fontSize = 13 + (has("lowvision") ? 9 : 0) + (has("cognitive") ? 4 : 0) + (has("motor") ? 2 : 0);
  const lineHeight = has("cognitive") ? 1.8 : has("lowvision") ? 1.5 : 1.4;
  const gap = 6 + (has("motor") ? 12 : 0) + (has("cognitive") ? 10 : 0);
  const target = 32 + (has("motor") ? 32 : 0) + (has("lowvision") ? 12 : 0) + (has("voice") ? 8 : 0);
  const contrast = has("lowvision") ? 1 : has("cognitive") ? 0.92 : 0.6;
  const radius = has("motor") ? 22 : 10;
  const copy = has("cognitive") ? P.plain : P.original;
  const simplified = has("cognitive");

  const ink = "oklch(0.22 0.05 270)";
  const muted = `oklch(0.22 0.05 270 / ${contrast})`;
  const pageBg = "oklch(1 0 0 / 0.72)";
  const chromeBg = "oklch(0.97 0.01 280 / 0.9)";
  const hairline = "oklch(0.22 0.05 270 / 0.1)";

  return (
    <div className="gradient-ring overflow-hidden rounded-[2.25rem] bg-glass shadow-[var(--shadow-lift)] backdrop-blur-xl">
      <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
        {/* ---------------- controls ---------------- */}
        <div className="border-b border-glass-border p-8 lg:border-b-0 lg:border-r md:p-10">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-secondary">
            <Sparkles className="h-3.5 w-3.5" /> {t.eyebrow}
          </span>
          <h3 className="mt-4 font-display text-2xl leading-tight md:text-3xl">
            {t.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {t.lede}
          </p>

          <div className="mt-7 divide-y divide-glass-border overflow-hidden rounded-2xl border border-glass-border bg-glass backdrop-blur">
            {ADAPTATIONS.map((a) => {
              const active = has(a.id);
              return (
                <button
                  key={a.id}
                  onClick={() => toggle(a.id)}
                  aria-pressed={active}
                  className="flex w-full items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-foreground/[0.04]"
                >
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-all"
                    style={{
                      backgroundImage: active ? "var(--gradient-hero)" : undefined,
                      background: active ? undefined : "oklch(0.22 0.05 270 / 0.06)",
                    }}
                  >
                    <a.icon
                      className={`h-4 w-4 ${active ? "text-primary-foreground" : "text-muted-foreground"}`}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold leading-tight">{a.label}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                      {a.note}
                    </span>
                  </span>
                  <span
                    className="relative h-5 w-9 shrink-0 rounded-full transition-colors"
                    style={{
                      backgroundImage: active ? "var(--gradient-hero)" : undefined,
                      background: active ? undefined : "oklch(0.22 0.05 270 / 0.14)",
                    }}
                  >
                    <span
                      className="absolute top-0.5 h-4 w-4 rounded-full bg-background shadow-sm transition-all"
                      style={{ left: active ? 18 : 2 }}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground">
              {t.activeCount(on.length, ADAPTATIONS.length)}
            </span>
            <button
              onClick={() => {
                setOn([]);
                setRewriting(true);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-glass-border px-3.5 py-2 text-xs font-semibold transition-colors hover:text-secondary"
            >
              <RotateCcw className="h-3.5 w-3.5" /> {t.reset}
            </button>
          </div>
        </div>


        {/* ---------------- live browser preview ---------------- */}
        <div
          className="relative flex flex-col p-6 md:p-9"
          style={{ background: "var(--gradient-soft)" }}
        >
          <div className="mb-4 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em]">
            <span className="text-muted-foreground">{t.layer}</span>
            <span className="flex items-center gap-1.5 text-secondary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-secondary" />
              {rewriting ? t.stateRewriting : on.length === 0 ? t.stateOriginal : t.stateApplied}
            </span>
          </div>


          {/* browser window */}
          <div
            className="overflow-hidden rounded-2xl border shadow-[var(--shadow-lift)] transition-colors duration-500"
            style={{ borderColor: hairline, background: pageBg, backdropFilter: "blur(16px)" }}
          >
            {/* chrome: traffic lights + tabs */}
            <div
              className="flex items-center gap-2 border-b px-3 pt-2.5"
              style={{ borderColor: hairline, background: chromeBg }}
            >
              <span className="flex items-center gap-1.5 pb-2.5">
                {["oklch(0.72 0.17 25)", "oklch(0.83 0.15 85)", "oklch(0.76 0.16 150)"].map((c) => (
                  <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
                ))}
              </span>
              <div className="flex min-w-0 items-end gap-1 overflow-hidden">
                <span
                  className="max-w-[10rem] truncate rounded-t-lg px-3 py-1.5 text-[10px] font-semibold"
                  style={{ background: pageBg, color: ink }}
                >
                  {P.tab}
                </span>
                {!simplified && (
                  <span
                    className="hidden max-w-[8rem] truncate rounded-t-lg px-3 py-1.5 text-[10px] sm:block"
                    style={{ color: muted }}
                  >
                    {P.tab2}
                  </span>
                )}
              </div>
            </div>

            {/* chrome: url bar */}
            <div
              className="flex items-center gap-2 border-b px-3 py-2"
              style={{ borderColor: hairline, background: chromeBg }}
            >
              <ChevronLeft className="h-3.5 w-3.5" style={{ color: muted }} />
              <ChevronRight className="h-3.5 w-3.5" style={{ color: muted }} />
              <RefreshCw
                className={`h-3.5 w-3.5 ${rewriting ? "animate-spin" : ""}`}
                style={{ color: muted }}
              />
              <span
                className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full px-3 py-1"
                style={{ background: "oklch(1 0 0 / 0.75)" }}
              >
                <Lock className="h-3 w-3 text-secondary" />
                <span className="truncate text-[10px]" style={{ color: muted }}>
                  {P.url}
                </span>
              </span>
              <span
                className="hidden shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-primary-foreground sm:flex"
                style={{ backgroundImage: "var(--gradient-hero)" }}
              >
                <Sparkles className="h-2.5 w-2.5" /> Navi on
              </span>
            </div>

            {/* ---- the page itself ---- */}
            <div
              className="transition-all duration-500 ease-out"
              style={{
                opacity: rewriting ? 0.35 : 1,
                filter: rewriting ? "blur(3px)" : "none",
              }}
            >
              {/* site nav */}
              <div
                className="flex items-center justify-between gap-3 border-b px-4 py-2.5 transition-all duration-500"
                style={{ borderColor: hairline }}
              >
                <span className="font-display text-sm" style={{ color: ink, fontSize: fontSize + 1 }}>
                  {P.brand}
                </span>
                {simplified ? (
                  <span
                    className="flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
                    style={{ background: "var(--gradient-sky)", color: "oklch(1 0 0)" }}
                  >
                    <Menu className="h-3 w-3" /> {P.menu}
                  </span>
                ) : (
                  <nav className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1">
                    {P.nav.map((n) => (
                      <span
                        key={n}
                        className="transition-all duration-500"
                        style={{
                          fontSize: Math.max(10, fontSize - 2),
                          color: muted,
                          paddingBlock: has("motor") ? 6 : 0,
                        }}
                      >
                        {n}
                      </span>
                    ))}
                  </nav>
                )}
              </div>

              {/* cookie / ad clutter — removed when adapting */}
              {on.length === 0 ? (
                <div
                  className="flex items-center justify-between gap-2 px-4 py-2 text-[10px]"
                  style={{ background: "oklch(0.83 0.15 85 / 0.25)", color: ink }}
                >
                  <span>{P.cookie}</span>
                  <span className="flex items-center gap-1 opacity-60">
                    <X className="h-3 w-3" />
                  </span>
                </div>
              ) : (
                <div
                  className="px-4 py-1.5 text-[10px] font-medium text-secondary"
                  style={{ background: "oklch(0.97 0.02 200 / 0.6)" }}
                >
                  {P.removed}
                </div>
              )}

              <div className={`grid ${simplified ? "" : "md:grid-cols-[1.6fr_0.9fr]"}`}>
                {/* main article */}
                <div className="p-4 md:p-5">
                  <span
                    className="text-[10px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: muted }}
                  >
                    {P.kicker}
                  </span>
                  <h4
                    className="font-display transition-all duration-500"
                    style={{ fontSize: fontSize + 8, lineHeight, color: ink, marginTop: 4 }}
                  >
                    {P.heading}
                  </h4>
                  <p
                    className="transition-all duration-500"
                    style={{ fontSize, lineHeight, marginTop: gap, color: muted }}
                  >
                    {copy}
                  </p>

                  {has("voice") && <Waveform label={P.reading} />}

                  <div
                    className="flex flex-col transition-all duration-500 sm:flex-row"
                    style={{ gap: Math.max(8, gap), marginTop: gap + 12 }}
                  >
                    <span
                      className="grid flex-1 place-items-center px-4 font-semibold text-primary-foreground transition-all duration-500"
                      style={{
                        height: target,
                        fontSize,
                        borderRadius: radius,
                        backgroundImage: "var(--gradient-hero)",
                      }}
                    >
                      {P.primary}
                    </span>
                    {!simplified && (
                      <span
                        className="grid flex-1 place-items-center px-4 font-semibold transition-all duration-500"
                        style={{
                          height: target,
                          fontSize,
                          borderRadius: radius,
                          background: "oklch(1 0 0 / 0.7)",
                          border: `1px solid ${hairline}`,
                          color: ink,
                        }}
                      >
                        {P.secondary}
                      </span>
                    )}
                  </div>

                  {!simplified && (
                    <div
                      className="mt-4 flex flex-wrap gap-x-4 gap-y-1"
                      style={{ fontSize: Math.max(9, fontSize - 3), color: muted }}
                    >
                      {P.minor.map((m) => (
                        <span key={m}>{m}</span>
                      ))}
                    </div>
                  )}
                </div>

                {/* sidebar — collapsed away when simplified */}
                {!simplified && (
                  <aside
                    className="border-t p-4 md:border-l md:border-t-0 md:p-5"
                    style={{ borderColor: hairline }}
                  >
                    {on.length === 0 && (
                      <div
                        className="mb-3 grid h-16 place-items-center rounded-lg text-[9px] uppercase tracking-widest"
                        style={{ background: "oklch(0.7 0.02 280 / 0.18)", color: muted }}
                      >
                        {P.ad}
                      </div>
                    )}
                    <span
                      className="text-[10px] font-semibold uppercase tracking-[0.18em]"
                      style={{ color: muted }}
                    >
                      {P.related}
                    </span>
                    <div className="mt-2 flex flex-col" style={{ gap: Math.max(6, gap - 4) }}>
                      {P.relatedItems.map((r) => (
                        <span
                          key={r}
                          className="rounded-lg px-2.5 transition-all duration-500"
                          style={{
                            fontSize: Math.max(10, fontSize - 2),
                            color: ink,
                            paddingBlock: has("motor") ? 10 : 5,
                            background: "oklch(1 0 0 / 0.6)",
                          }}
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </aside>
                )}
              </div>
            </div>
          </div>

          {/* readouts */}
          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { k: t.readouts.body, v: `${fontSize}px`, n: t.readouts.bodyNote },
              { k: t.readouts.target, v: `${target}px`, n: t.readouts.targetNote },
              { k: t.readouts.contrast, v: `${Math.round(contrast * 100)}%`, n: t.readouts.contrastNote },
              {
                k: t.readouts.distractions,
                v: on.length === 0 ? t.readouts.high : simplified ? t.readouts.none : t.readouts.low,
                n: t.readouts.distractionsNote,
              },
            ].map((s) => (
              <div
                key={s.k}
                className="rounded-2xl border border-glass-border px-2 py-3 text-center backdrop-blur"
                style={{ background: "var(--glass)" }}
              >
                <dt className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  {s.k}
                </dt>
                <dd className="mt-1 font-display text-lg leading-none">{s.v}</dd>
                <dd className="mt-1 text-[9px] uppercase tracking-wider text-muted-foreground">
                  {s.n}
                </dd>
              </div>
            ))}
          </dl>

        </div>
      </div>
    </div>
  );
}

/** Animated "reading aloud" waveform. */
function Waveform({ label }: { label: string }) {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((v) => v + 1), 110);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mt-4 flex items-center gap-3 rounded-2xl bg-background/50 px-4 py-3">
      <span className="flex h-7 items-end gap-[3px]">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="w-[3px] rounded-full transition-[height] duration-150 ease-out"
            style={{
              height: `${25 + Math.abs(Math.sin(i * 0.7 + t * 0.5)) * 70}%`,
              backgroundImage: "var(--gradient-hero)",
            }}
          />
        ))}
      </span>
      <span className="text-xs font-medium text-secondary">{label}</span>
    </div>
  );
}
