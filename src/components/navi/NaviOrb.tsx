import { useEffect, useRef, useState } from "react";

/**
 * The Navi orb: a living sphere that tilts toward the pointer, breathes, and
 * pulses concentric rings while "listening".
 *
 * Pass `animated={false}` for a completely static bubble (used as the logo).
 */
export function NaviOrb({
  size = 176,
  listening = true,
  animated = true,
  className = "",
}: {
  size?: number;
  listening?: boolean;
  animated?: boolean;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!animated) return;
    const onMove = (e: PointerEvent) => {
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      setTilt({ x: Math.max(-1, Math.min(1, dx)), y: Math.max(-1, Math.min(1, dy)) });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [animated]);

  const rings = animated && listening;

  return (
    <div
      ref={wrap}
      className={`relative grid place-items-center ${className}`}
      style={{ width: size, height: size }}
    >
      {rings &&
        [0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute rounded-full border"
            style={{
              width: size,
              height: size,
              borderColor: "oklch(0.48 0.28 289 / 0.35)",
              animation: `ping 3s cubic-bezier(0,0,0.2,1) ${i * 1}s infinite`,
            }}
          />
        ))}
      <div
        className="absolute rounded-full opacity-70"
        style={{
          width: size * 0.9,
          height: size * 0.9,
          background: "var(--gradient-orb)",
          filter: `blur(${Math.max(4, size * 0.12)}px)`,
        }}
      />
      <div
        className={`relative rounded-full ${animated ? "breathe transition-transform duration-300 ease-out" : ""}`}
        style={{
          width: size * 0.82,
          height: size * 0.82,
          background: "var(--gradient-orb)",
          backgroundPosition: animated ? `${50 + tilt.x * 22}% ${50 + tilt.y * 22}%` : "50% 50%",
          boxShadow: `inset ${-size * 0.08}px ${-size * 0.11}px ${size * 0.26}px oklch(1 0 0 / 0.55), inset ${size * 0.09}px ${size * 0.125}px ${size * 0.28}px oklch(0.45 0.22 262 / 0.55), var(--shadow-glow)`,
          transform: animated
            ? `translate3d(${tilt.x * 12}px, ${tilt.y * 12}px, 0)`
            : undefined,
        }}
      >
        <span
          className="absolute left-[22%] top-[16%] h-[22%] w-[30%] rounded-full blur-md"
          style={{ background: "oklch(1 0 0 / 0.75)" }}
        />
      </div>
    </div>
  );
}
