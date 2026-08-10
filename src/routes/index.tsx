import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Zap } from "lucide-react";
import { AuroraBackground } from "@/components/navi/AuroraBackground";
import { SiteHeader } from "@/components/navi/SiteHeader";
import { Hero } from "@/components/navi/Hero";
import { AdaptationMarquee } from "@/components/navi/AdaptationMarquee";
import { TransformSlider } from "@/components/navi/TransformSlider";
import { FeatureOrbit } from "@/components/navi/FeatureOrbit";
import { NeedsPlayground } from "@/components/navi/NeedsPlayground";
import { CtaSection } from "@/components/navi/CtaSection";
import { WhyNavi } from "@/components/navi/WhyNavi";
import { PricingSection } from "@/components/navi/PricingSection";
import { SiteFooter } from "@/components/navi/SiteFooter";
import { Reveal } from "@/components/navi/Reveal";
import { useT } from "@/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Navi — The AI App That Rewrites Any Website Around You" },
      {
        name: "description",
        content:
          "Navi is a generative AI mobile app that rebuilds any website live around your vision, hands and attention — voice navigation, page simplification and a paper scanner.",
      },
      { property: "og:title", content: "Navi — The AI App That Rewrites Any Website Around You" },
      {
        property: "og:description",
        content:
          "Say “Hey Navi” and browse your way: adaptive layouts, voice control, simplified pages and OCR help for paper.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});


function Index() {
  const t = useT();
  return (
    <div id="top" className="relative min-h-screen">
      <AuroraBackground />
      <SiteHeader />

      <main>
        <Hero />

        <Reveal>
          <div className="mx-auto max-w-6xl px-6">
            <AdaptationMarquee />
          </div>
        </Reveal>

        {/* TRANSFORM */}
        <section id="transform" className="mx-auto max-w-6xl px-6 py-28">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-secondary">
                  <Zap className="h-3.5 w-3.5" /> {t.transform.eyebrow}
                </span>
                <h2 className="mt-4 max-w-2xl text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.03]">
                  {t.transform.title}
                </h2>
              </div>
              <p className="max-w-sm text-muted-foreground">
                {t.transform.lede}
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="mt-10">
            <TransformSlider />
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ArrowDown className="h-3.5 w-3.5" /> {t.transform.hint}
            </p>
          </Reveal>
        </section>

        {/* WHY NAVI */}
        <section className="mx-auto max-w-6xl px-6 pb-28">
          <WhyNavi />
        </section>


        {/* FEATURES */}
        <section id="features" className="mx-auto max-w-6xl px-6 pb-28">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-secondary">
                {t.features.eyebrow}
              </span>
              <h2 className="mt-4 text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.03]">
                {t.features.title}
              </h2>
            </div>
          </Reveal>
          <Reveal delay={120} className="mt-14">
            <FeatureOrbit />
          </Reveal>
        </section>

        {/* NEEDS */}
        <section id="needs" className="mx-auto max-w-6xl px-6 pb-28">
          <Reveal>
            <NeedsPlayground />
          </Reveal>
        </section>

        {/* PRICING */}
        <section id="pricing" className="mx-auto max-w-6xl px-6 pb-28">
          <Reveal>
            <PricingSection />
          </Reveal>
        </section>

        {/* CTA */}
        <section id="get" className="mx-auto max-w-6xl px-6 pb-24">
          <Reveal>
            <CtaSection />
          </Reveal>
        </section>
      </main>

      <SiteFooter />

    </div>
  );
}
