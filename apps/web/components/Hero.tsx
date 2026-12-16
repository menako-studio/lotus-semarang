"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { trackEvent } from "@/lib/analytics";

/* ─── Entrance ──────────────────────────────────────────────────────────────
 * The `.enter` CSS animation (globals.css) starts at first paint, so the
 * headline and image never wait for JavaScript. A framer-motion `initial`
 * state would render them at opacity 0 until hydration (LCP was ~4 s).
 * ──────────────────────────────────────────────────────────────────────────── */
/* ─── Hero Component ─────────────────────────────────────────────────────── */
export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      className="min-h-screen flex items-center bg-cream overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-0"
      aria-label="Lotus Akupunktur, Hidroterapi, Fisioterapi"
    >
      <div className="container-wellness w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center min-h-[calc(100vh-7rem)]">

          {/* ── LEFT: Content ── */}
          <div className="flex flex-col gap-6 lg:gap-8 py-8 lg:py-16">

            {/* Main Headline — eyebrow lives inside the h1 so the heading carries "Semarang" */}
            <h1
              className="enter font-display font-black text-espresso"
              style={{
                fontSize: "clamp(2.75rem, 6vw, 5.25rem)",
                lineHeight: "1.02",
                letterSpacing: "-0.025em",
              }}
            >
              <span className="block mb-6 lg:mb-8 font-sans font-bold text-sm text-espresso/75 tracking-wider uppercase leading-normal">
                {t("hero.eyebrow")}
              </span>
              {t("hero.titleStart")}{" "}
              <span className="relative inline-block text-blush">
                {t("hero.titleEnd")}
                {/* Underline squiggle decoration */}
                <svg
                  className="absolute -bottom-2.5 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8C50 2 100 10 150 5C200 0 250 9 298 4"
                    stroke="#D65A8C"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    opacity="0.8"
                  />
                </svg>
              </span>
            </h1>

            {/* Subheading */}
            <p className="enter font-sans text-espresso/75 leading-relaxed max-w-lg text-base md:text-lg [--enter-delay:150ms]">
              {t("hero.subheading")}
            </p>

            {/* CTA Buttons: [RESERVASI SEKARANG] [TENTANG KAMI] */}
            <div className="enter flex flex-wrap items-center gap-3.5 pt-2 [--enter-delay:250ms]">
              <Link
                href="/reservasi"
                onClick={() => trackEvent("click_cta", { cta_name: "Hero Reservasi Sekarang", cta_location: "hero_primary" })}
                className="btn-pill-dark group gap-2.5 py-4 px-8 text-base shadow-warm"
              >
                {t("hero.ctaStart")}
                <ArrowRight aria-hidden="true"
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/tentang-kami"
                onClick={() => trackEvent("click_cta", { cta_name: "Hero Tentang Kami", cta_location: "hero_secondary" })}
                className="btn-pill-outline py-4 px-8 text-base"
              >
                {t("hero.ctaAbout")}
              </Link>
            </div>
          </div>

          {/* ── RIGHT: Image Block ── */}
          <div className="relative flex items-center justify-center lg:justify-end">
            {/* Background color blob */}
            <div
              className="absolute inset-0 rounded-[3rem] lg:rounded-[4rem] -rotate-3 bg-blush/20"
            />

            {/* Main image container — rounded mask */}
            <div
              className="relative w-full max-w-[480px] lg:max-w-none img-zoom shadow-warm-xl"
              style={{ borderRadius: "3rem", overflow: "hidden", aspectRatio: "4/5" }}
            >
              {/* Subtle warm ambient tint */}
              <div
                className="absolute inset-0 z-10 pointer-events-none mix-blend-color bg-blush/10"
              />
              <Image
                src="/images/lotus_consultation_doctor_patient_model_hijab.jpg"
                alt="Terapis profesional Lotus Semarang memberikan perawatan dalam suasana yang nyaman dan privat"
                fill
                priority
                quality={85}
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
