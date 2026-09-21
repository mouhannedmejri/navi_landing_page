import { FileText, Mail, ExternalLink, Sparkles, ArrowUpRight, Linkedin } from "lucide-react";
import mistralLogo from "@/assets/mistral-logo.svg";
import talanLogo from "@/assets/talan-logo.svg";
import { useT } from "@/i18n";
import { LanguageToggle } from "./LanguageToggle";

/* ------------------------------------------------------------------ *
 *  RESEARCH PAPERS
 *  Add one object per paper. Each entry becomes its own footer card.
 *  title   — paper title
 *  authors — authors line
 *  venue   — journal / conference / year (optional)
 *  url     — link to the PDF or page (use "#" if not published yet)
 * ------------------------------------------------------------------ */
const RESEARCH_PAPERS = [
  {
    title: "Assessment of Smartphone-Based Spiral Tracing in Multiple Sclerosis",
    authors: "Bernardis et al.",
    venue: "Frontiers Med. Technol. · 2021",
    url: "https://doi.org/10.3389/fmedt.2021.733568",
  },
  {
    title: "Smartphone-Based Monitoring of Parkinson Disease",
    authors: "Kabelac et al.",
    venue: "JMIR mHealth · 2020",
    url: "https://doi.org/10.2196/21543",
  },
  {
    title: "Symbol Search Deficit Predicts Future Reading Difficulties From Age 3",
    authors: "Bellocchi et al.",
    venue: "Developmental Science · 2026",
    url: "#",
  },
];

/* ------------------------------------------------------------------ *
 *  CONTACTS — add one object per person or inbox.
 * ------------------------------------------------------------------ */


export function SiteFooter() {
  const t = useT().footer;
  const NAV_LINKS = t.navLinks;
  const CONTACTS = t.contacts;
  return (
    <footer id="contact" className="relative mt-8 overflow-hidden">
      {/* gradient hairline + glow */}
      <span
        aria-hidden
        className="block h-px w-full"
        style={{ backgroundImage: "var(--gradient-hero)", opacity: 0.6 }}
      />
      <span
        aria-hidden
        className="drift pointer-events-none absolute -bottom-40 left-1/2 h-[30rem] w-[46rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-aurora)" }}
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-16">
        {/* brand row */}
        <div className="flex flex-col gap-6 pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-3xl font-semibold">
              <span className="text-gradient">Navi</span>
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              {t.tagline}
            </p>
          </div>
          <nav className="flex flex-wrap gap-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="inline-flex items-center gap-1.5 rounded-full bg-glass px-4 py-2 text-xs font-semibold backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:text-secondary hover:shadow-[var(--shadow-soft)]"
              >
                {l.label}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </nav>
        </div>

        <div className="grid gap-12 border-t border-foreground/10 pt-12 md:grid-cols-[1.15fr_0.85fr]">
          {/* research papers */}
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
              <FileText className="h-3.5 w-3.5" /> {t.papersTitle}
            </span>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {RESEARCH_PAPERS.map((p, i) => (
                <a
                  key={p.title}
                  href={p.url}
                  target={p.url.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="gradient-ring group relative flex flex-col gap-3 rounded-2xl bg-glass p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
                >
                  <span className="flex items-center justify-between">
                    <span
                      className="grid h-9 w-9 place-items-center rounded-xl"
                      style={{ background: "var(--gradient-sky)" }}
                      aria-hidden
                    >
                      <FileText className="h-4 w-4 text-primary-foreground" />
                    </span>
                    <span className="font-display text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="block font-display text-sm font-semibold leading-snug">
                    {p.title}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {p.authors}
                    {p.venue ? ` · ${p.venue}` : ""}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-secondary">
                    {t.readPaper}
                    <ExternalLink className="h-3 w-3 transition-transform group-hover:-translate-y-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* contact + credits */}
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
              <Mail className="h-3.5 w-3.5" /> {t.contactTitle}
            </span>
            <div className="mt-6 space-y-3">
              {CONTACTS.map((c) => (
                <a
                  key={c.value}
                  href={c.href}
                  className="group flex items-center justify-between rounded-2xl bg-glass px-4 py-3.5 text-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
                >
                  <span className="text-muted-foreground">{c.label}</span>
                  <span className="flex items-center gap-2 font-medium transition-colors group-hover:text-secondary">
                    {c.value}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>

            <div
              className="mt-4 rounded-2xl p-5 text-sm leading-relaxed text-primary-foreground shadow-[var(--shadow-soft)]"
              style={{ backgroundImage: "var(--gradient-hero)" }}
            >
              <p className="flex items-center gap-2 font-display text-sm font-semibold">
                <Sparkles className="h-4 w-4" /> {t.aiNote}
              </p>
              <p className="mt-3 text-primary-foreground/85">
                {t.creditA}{" "}
                <a
                  href="https://tn.linkedin.com/company/talan-tunisie"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-primary-foreground underline decoration-primary-foreground/50 underline-offset-4"
                >
                  Talan Tunisie
                  <Linkedin className="h-3.5 w-3.5" />
                </a>{" "}
                {t.creditB}{" "}
                <a
                  href="https://www.talan.com/global/fr"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-primary-foreground underline decoration-primary-foreground/50 underline-offset-4"
                >
                  Talan
                </a>
              </p>
            </div>

            {/* partner logos */}
            <div className="mt-6">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
                <Sparkles className="h-3.5 w-3.5" /> {t.poweredBy}
              </span>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <a
                  href="https://mistral.ai/"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex h-16 items-center gap-3 rounded-2xl bg-glass px-5 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
                >
                  <img
                    src={mistralLogo}
                    alt="Mistral AI"
                    className="h-9 w-9"
                  />
                  <span className="font-display text-sm font-semibold transition-colors group-hover:text-secondary">
                    Mistral AI
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="https://www.talan.com/global/fr"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex h-16 items-center gap-3 rounded-2xl bg-glass px-5 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
                >
                  <img
                    src={talanLogo}
                    alt="Talan"
                    className="h-7 w-auto"
                  />
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-2 border-t border-foreground/10 pb-12 pt-8 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {t.rights}</p>
          <LanguageToggle />
          <a href="#top" className="inline-flex items-center gap-1.5 hover:text-secondary">
            {t.backToTop} <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
