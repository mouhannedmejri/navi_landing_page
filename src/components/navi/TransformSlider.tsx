import { useCallback, useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { useT } from "@/i18n";

/** Drag-to-reveal: a cluttered page on the left, the Navi rebuild on the right. */
export function TransformSlider() {
  const t = useT().transform;
  const [pos, setPos] = useState(46);
  const track = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = track.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.max(6, Math.min(94, ((clientX - r.left) / r.width) * 100)));
  }, []);

  useEffect(() => {
    const move = (e: PointerEvent) => dragging.current && setFromClientX(e.clientX);
    const up = () => (dragging.current = false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [setFromClientX]);

  return (
    <div
      ref={track}
      onPointerDown={(e) => {
        dragging.current = true;
        setFromClientX(e.clientX);
      }}
      className="gradient-ring relative h-[26rem] cursor-ew-resize select-none overflow-hidden rounded-[2rem] bg-glass shadow-[var(--shadow-lift)] backdrop-blur-xl md:h-[30rem]"
    >
      {/* AFTER — the Navi rebuild is the base layer, always fully laid out */}
      <div className="absolute inset-0 p-6 md:p-8" style={{ background: "var(--gradient-soft)" }}>
        <p className="text-right text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">
          {t.afterLabel}
        </p>
        <div className="flex h-full flex-col justify-center pb-10 md:pl-[46%]">
          <h3 className="font-display text-2xl leading-tight md:text-3xl">
            {t.afterTitleA}
            <br />
            {t.afterTitleB}
          </h3>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground">
            {t.afterBody}
          </p>
          <div className="mt-7 flex flex-col gap-3 md:max-w-xs">
            <span
              className="grid h-14 place-items-center rounded-2xl font-display text-base text-primary-foreground shadow-[var(--shadow-soft)]"
              style={{ backgroundImage: "var(--gradient-hero)" }}
            >
              {t.afterCtaA}
            </span>
            <span className="grid h-14 place-items-center rounded-2xl bg-glass font-display text-base backdrop-blur">
              {t.afterCtaB}
            </span>
          </div>
        </div>
      </div>


      {/* BEFORE — the cluttered original, clipped away as you drag right */}
      <div
        className="absolute inset-0 bg-card p-6 md:p-8"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-destructive">
          {t.beforeLabel}
        </p>
        <div className="mt-4 space-y-2">
          <div className="flex gap-2">
            {Array.from({ length: 7 }).map((_, i) => (
              <span key={i} className="h-2.5 flex-1 rounded-full bg-foreground/15" />
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2 pt-2">
            {Array.from({ length: 24 }).map((_, i) => (
              <span
                key={i}
                className="h-8 rounded-md bg-foreground/10"
                style={{ opacity: 0.4 + ((i * 7) % 10) / 20 }}
              />
            ))}
          </div>
          <div className="space-y-1.5 pt-3">
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className="block h-1.5 rounded-full bg-foreground/15"
                style={{ width: `${60 + ((i * 13) % 40)}%` }}
              />
            ))}
          </div>
          <div className="flex gap-2 pt-2">
            <span className="h-6 w-20 rounded bg-destructive/25" />
            <span className="h-6 w-16 rounded bg-foreground/15" />
            <span className="h-6 w-24 rounded bg-foreground/15" />
          </div>
        </div>
      </div>


      {/* handle */}
      <div
        className="absolute inset-y-0 z-10 w-0.5"
        style={{ left: `${pos}%`, background: "var(--gradient-hero)" }}
      >
        <button
          type="button"
          aria-label={t.handleLabel}
          className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-primary-foreground shadow-[var(--shadow-glow)]"
          style={{ backgroundImage: "var(--gradient-hero)" }}
        >
          <MoveHorizontal className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
