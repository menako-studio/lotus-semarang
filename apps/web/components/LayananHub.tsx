"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";

const SERVICES = [
  { key: "akupunktur", href: "/layanan/akupunktur", accent: "bg-blush-soft border-blush/30 text-lotus-deep" },
  { key: "hidroterapi", href: "/layanan/hidroterapi", accent: "bg-hydro-soft border-hydro/30 text-hydro-deep" },
  { key: "fisioterapi", href: "/layanan/fisioterapi", accent: "bg-sage-soft border-sage/30 text-forest" },
  { key: "swimCourse", href: "/layanan/swim-course", accent: "bg-sand-soft border-sand/40 text-espresso" },
] as const;

/** Hub page: one card per service, each linking to its own page. */
export function LayananHub() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white text-espresso">
      <section className="pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="container-wellness">
          <header className="max-w-2xl mx-auto text-center mb-14">
            <span className="tag-pill bg-blush/20 text-lotus-deep font-bold text-xs uppercase tracking-wider mb-4 inline-block border border-blush/20">
              {t("services.eyebrow")}
            </span>
            <h1 className="font-display font-black text-espresso text-4xl lg:text-5xl leading-tight">
              {t("services.hubTitle")}
            </h1>
          </header>

          <ul className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {SERVICES.map((s) => (
              <li key={s.key}>
                <Link
                  href={s.href}
                  className="group block h-full rounded-3xl border bg-white p-8 shadow-warm transition-shadow duration-300 hover:shadow-warm-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-deep focus-visible:ring-offset-2"
                >
                  <span className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${s.accent}`}>
                    {t(`services.${s.key}.name`)}
                  </span>
                  <h2 className="font-display font-black text-espresso text-2xl mt-5 mb-2">
                    {t(`services.${s.key}.tagline`)}
                  </h2>
                  <p className="font-sans text-base leading-relaxed text-espresso/75 mb-6">
                    {t(`services.${s.key}.desc`)}
                  </p>
                  <span className="inline-flex items-center gap-2 font-sans text-sm font-bold text-espresso group-hover:text-blush-deep">
                    {t("services.learnMore")}
                    <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
