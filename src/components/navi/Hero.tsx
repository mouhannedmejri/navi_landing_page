import { useEffect, useMemo, useState } from "react";
import { ChevronRight, Mic, Plus, ArrowUp, Send, Sparkles, MessageCircle, Navigation, UserRound, Maximize } from "lucide-react";
import { NaviOrb } from "./NaviOrb";
import { useT } from "@/i18n";

function useTypewriter(text: string, speed = 45) {
  const [out, setOut] = useState("");
  useEffect(() => {
    setOut("");
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return out;
}

export function Hero() {
  const t = useT();
  const h = t.hero;
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<"voice" | "text">("voice");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const current = h.commands[index] ?? h.commands[0]!;
  const typed = useTypewriter(current);
  const done = typed.length === current.length;

  useEffect(() => {
    if (!done) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % h.commands.length), 2600);
    return () => clearTimeout(id);
  }, [done, index, h.commands.length]);

  const steps = useMemo(() => h.steps[index] ?? [], [index, h.steps]);

  return (
    <section className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 pb-28 pt-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <span className="gradient-ring inline-flex items-center gap-2 rounded-full bg-glass px-3.5 py-1.5 text-xs font-medium text-secondary backdrop-blur">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
          {h.badge}
        </span>

        <h1 className="mt-6 text-[clamp(2.75rem,6vw,4.5rem)] font-semibold leading-[0.98]">
          {h.titleA}
          <br />
          <span className="text-gradient">{h.titleB}</span>
          {h.titleC}
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{h.lede}</p>

        {/* live command console */}
        <div className="gradient-ring mt-9 max-w-xl rounded-3xl bg-glass p-1.5 shadow-[var(--shadow-soft)] backdrop-blur-xl">
          <div className="flex rounded-[1.15rem] bg-background/40 p-1">
            {(["voice", "text"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-2 text-xs font-semibold capitalize transition-all duration-300 ${
                  mode === m
                    ? "text-primary-foreground shadow-[var(--shadow-soft)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                style={mode === m ? { backgroundImage: "var(--gradient-hero)" } : undefined}
              >
                {m === "voice" ? <Mic className="h-3.5 w-3.5" /> : <Send className="h-3.5 w-3.5" />}
                {m === "voice" ? h.voice : h.text}
              </button>
            ))}
          </div>

          <div className="px-4 pb-4 pt-4">
            <p className="min-h-[3.25rem] font-display text-lg leading-snug">
              {typed}
              <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 animate-pulse bg-primary align-middle" />
            </p>

            {/* waveform reacts while typing */}
            <div className="mt-1 flex h-8 items-end gap-[3px]">
              {Array.from({ length: 34 }).map((_, i) => (
                <span
                  key={i}
                  className="w-full rounded-full transition-all duration-200"
                  style={{
                    height:
                      !mounted || done
                        ? "12%"
                        : `${Math.round(18 + Math.abs(Math.sin(i * 1.7 + typed.length)) * 78)}%`,
                    backgroundImage: "var(--gradient-hero)",
                    opacity: done ? 0.25 : 0.85,
                  }}
                />
              ))}
            </div>

            <ul className="mt-4 space-y-2">
              {steps.map((s, i) => (
                <li
                  key={s}
                  className="flex items-center gap-2.5 text-sm text-muted-foreground transition-all duration-500"
                  style={{
                    opacity: typed.length > (i + 1) * (current.length / 4) ? 1 : 0.25,
                    transform:
                      typed.length > (i + 1) * (current.length / 4)
                        ? "translateX(0)"
                        : "translateX(-6px)",
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-secondary" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#get"
            className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform duration-300 hover:-translate-y-0.5"
            style={{ backgroundImage: "var(--gradient-hero)" }}
          >
            {h.ctaPrimary}
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#transform"
            className="inline-flex items-center gap-2 rounded-full bg-glass px-7 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:text-secondary"
          >
            {h.ctaSecondary}
          </a>
        </div>
      </div>

      {/* phone: the Navi app home screen */}
      <div className="relative mx-auto w-full max-w-[22rem]">
        <div
          className="spin-slow absolute left-1/2 top-1/2 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: "var(--gradient-aurora)" }}
        />
        <div className="float-slow gradient-ring relative rounded-[2.75rem] bg-glass p-3 shadow-[var(--shadow-lift)] backdrop-blur-2xl">
          <div
            className="relative flex flex-col overflow-hidden rounded-[2.25rem] px-5 pb-5 pt-5"
            style={{ background: "var(--gradient-soft)" }}
          >
            {/* app header */}
            <div className="flex items-center gap-3">
              <NaviOrb size={44} listening={!done} />
              <span className="min-w-0">
                <span className="block font-display text-lg font-semibold leading-tight">
                  {h.phone.appName}
                </span>
                <span className="block text-xs text-muted-foreground">{h.phone.status}</span>
              </span>
            </div>

            {/* hero orb + titles */}
            <NaviOrb className="mx-auto mt-6" size={132} listening={!done} />
            <p className="mt-5 text-center font-display text-2xl font-semibold leading-tight">
              {h.phone.title}
            </p>
            <p className="mx-auto mt-2 max-w-[16rem] text-center text-sm leading-snug text-muted-foreground">
              {h.phone.subtitle}
            </p>
            <p className="mt-3 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-secondary">
              {done ? h.phone.appName : h.phone.listening}
            </p>

            {/* suggestion chips */}
            <div className="mt-5 space-y-2">
              {h.phone.suggestions.map((s, i) => (
                <div
                  key={s}
                  className="w-fit max-w-full rounded-2xl bg-glass px-4 py-2.5 text-sm font-medium backdrop-blur transition-all duration-300 hover:translate-x-1 hover:shadow-[var(--shadow-soft)]"
                  style={{ animation: `fade-in 0.5s ease-out ${i * 0.12}s both` }}
                >
                  {s}
                </div>
              ))}
            </div>

            {/* composer */}
            <div className="mt-4 flex items-center gap-2.5 rounded-3xl bg-glass p-2.5 backdrop-blur">
              <Plus className="h-5 w-5 shrink-0 text-primary" />
              <span className="min-w-0 flex-1 truncate border-b border-foreground/10 pb-1 text-sm text-muted-foreground">
                {h.phone.placeholder}
              </span>
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-primary-foreground shadow-[var(--shadow-glow)]"
                style={{ backgroundImage: "var(--gradient-hero)" }}
              >
                <ArrowUp className="h-4 w-4" />
              </span>
            </div>

            {/* bottom tab bar with the mic orb */}
            <div className="relative mt-4 flex items-end justify-between rounded-3xl bg-glass px-4 pb-2.5 pt-3 backdrop-blur">
              {[
                { icon: Navigation, label: h.phone.tabs.navigate, active: false },
                { icon: MessageCircle, label: h.phone.tabs.navi, active: true },
              ].map((tb) => (
                <span key={tb.label} className="flex w-14 flex-col items-center gap-1">
                  <tb.icon
                    className={`h-4 w-4 ${tb.active ? "text-primary" : "text-muted-foreground"}`}
                  />
                  <span
                    className={`text-[10px] font-semibold ${tb.active ? "text-primary" : "text-muted-foreground"}`}
                  >
                    {tb.label}
                  </span>
                </span>
              ))}

              {/* centre mic orb — same living animation */}
              <span className="relative -mt-7 grid place-items-center">
                <NaviOrb size={56} listening />
                <Mic className="pointer-events-none absolute h-4 w-4 text-primary-foreground drop-shadow" />
              </span>

              {[
                { icon: Maximize, label: h.phone.tabs.scanner },
                { icon: UserRound, label: h.phone.tabs.account },
              ].map((tb) => (
                <span key={tb.label} className="flex w-14 flex-col items-center gap-1">
                  <tb.icon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-[10px] font-semibold text-muted-foreground">{tb.label}</span>
                </span>
              ))}
            </div>

            <span className="mx-auto mt-3 block h-1 w-24 rounded-full bg-foreground/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
