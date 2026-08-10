import { Languages } from "lucide-react";
import { useLanguage, type Lang } from "@/i18n";

const OPTIONS: { id: Lang; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "fr", label: "FR" },
];

/** Pill switch between English and French for the whole landing page. */
export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`gradient-ring inline-flex items-center gap-1 rounded-full bg-glass p-1 backdrop-blur ${className}`}
      role="group"
      aria-label="Language"
    >
      <Languages className="ml-1.5 h-3.5 w-3.5 text-muted-foreground" aria-hidden />
      {OPTIONS.map((o) => {
        const active = lang === o.id;
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => setLang(o.id)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide transition-all duration-300 ${
              active
                ? "text-primary-foreground shadow-[var(--shadow-soft)]"
                : "text-muted-foreground hover:text-foreground"
            }`}
            style={active ? { backgroundImage: "var(--gradient-hero)" } : undefined}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
