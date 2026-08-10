import { useEffect, useRef, useState } from "react";

/**
 * Ambient aurora field. Three drifting gradient masses plus a soft light
 * that follows the pointer, so the page never reads as a static box.
 */
export function AuroraBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${e.clientX}px`);
        el.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="grain pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ background: "var(--gradient-soft)" }}
    >
      <div
        className="drift absolute -left-40 -top-52 h-[46rem] w-[46rem] rounded-full opacity-55 blur-[110px]"
        style={{ background: "var(--gradient-orb)" }}
      />
      <div
        className="drift absolute -right-56 top-1/4 h-[40rem] w-[40rem] rounded-full opacity-45 blur-[120px]"
        style={{ background: "var(--gradient-sky)", animationDelay: "-8s" }}
      />
      <div
        className="drift absolute -bottom-56 left-1/4 h-[42rem] w-[42rem] rounded-full opacity-40 blur-[130px]"
        style={{ background: "linear-gradient(135deg,#cc94e7,#702ded)", animationDelay: "-15s" }}
      />
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: ready ? 1 : 0,
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 30%), oklch(1 0 0 / 0.55), transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.22 0.05 270 / 1) 1px, transparent 1px), linear-gradient(90deg, oklch(0.22 0.05 270 / 1) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 50% 20%, #000 20%, transparent 75%)",
        }}
      />
    </div>
  );
}
