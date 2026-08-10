import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import naviLogo from "@/assets/navi-logo.png.asset.json";
import { useT } from "@/i18n";
import { LanguageToggle } from "./LanguageToggle";

export function SiteHeader() {
  const t = useT();
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full px-4 py-2.5 transition-all duration-500"
        style={{
          background: stuck ? "var(--glass)" : "transparent",
          border: `1px solid ${stuck ? "var(--glass-border)" : "transparent"}`,
          backdropFilter: stuck ? "blur(20px)" : "none",
          boxShadow: stuck ? "var(--shadow-soft)" : "none",
        }}
      >
        <a href="#top" className="flex items-center gap-2.5">
          <img src={naviLogo.url} alt="Navi logo" className="h-8 w-8 rounded-xl object-cover" />
          <span className="text-gradient font-display text-xl font-semibold">Navi</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {t.nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-glass hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <a
            href="#get"
            className="group hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
            style={{ backgroundImage: "var(--gradient-hero)" }}
          >
            {t.nav.cta}
            <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
