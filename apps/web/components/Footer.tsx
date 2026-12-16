"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MapPin, Phone, Instagram, Clock, Facebook } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { trackDirectContact, trackWhatsAppLead } from "@/lib/analytics";

export function Footer() {
  const { t } = useLanguage();
  // Static pages are prerendered at build time; refresh the year in the browser.
  const [year, setYear] = useState(new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);

  const navLinks = [
    { label: t("services.akupunktur.name"),  href: "/layanan/akupunktur" },
    { label: t("services.hidroterapi.name"), href: "/layanan/hidroterapi" },
    { label: t("services.fisioterapi.name"), href: "/layanan/fisioterapi" },
    { label: t("services.swimCourse.name"), href: "/layanan/swim-course" },
    { label: t("navbar.tentangKami"), href: "/tentang-kami" },
    { label: t("footer.allServices"), href: "/layanan" },
  ];

  return (
    <footer className="bg-espresso text-cream overflow-hidden pb-20 md:pb-0">
      {/* ── Main Footer ── */}
      <div className="section-pad">
        <div className="container-wellness">
          <div className="grid lg:grid-cols-[2fr_1fr_1.5fr] gap-12 lg:gap-16 mb-12">

            {/* Brand column */}
            <div>
              <div className="mb-5">
                <div
                  className="font-display font-black text-cream"
                  style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", letterSpacing: "-0.02em", lineHeight: "1" }}
                >
                  Lotus
                </div>
                <div className="font-sans text-cream/70 text-xs tracking-widest uppercase mt-1">
                  Akupunktur · Hidroterapi · Fisioterapi
                </div>
              </div>
              <p className="font-sans text-cream/75 leading-relaxed max-w-sm" style={{ fontSize: "0.9rem" }}>
                {t("footer.desc")}
              </p>

              {/* Operating hours */}
              <div className="flex items-start gap-3 mt-6">
                <Clock aria-hidden="true" size={15} className="text-peach mt-0.5 flex-shrink-0" />
                <div className="font-sans text-cream/75 text-sm">
                  <div className="font-semibold text-cream/90 mb-1">{t("footer.opsHours")}</div>
                  <div>{t("footer.mondaySaturday")}</div>
                  <div>{t("footer.sundayClosed")}</div>
                </div>
              </div>
            </div>

            {/* Nav links */}
            <div>
              <h2 className="font-sans text-cream/70 text-xs tracking-widest uppercase mb-4 font-semibold">
                {t("footer.servicesHeader")}
              </h2>
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-3 md:py-1.5 font-sans text-cream/75 hover:text-cream transition-colors duration-200 text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h2 className="font-sans text-cream/70 text-xs tracking-widest uppercase mb-4 font-semibold">
                {t("footer.contactHeader")}
              </h2>
              <div className="flex flex-col gap-2">

                 {/* Address */}
                <a
                  href="https://maps.app.goo.gl/PWpA655K59Gq82Xy9"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackDirectContact("maps", "Footer Maps Click - Jl Pamularsih")}
                  className="flex items-start gap-3 py-3 md:py-1.5 group"
                >
                  <MapPin aria-hidden="true" size={16} className="text-peach mt-0.5 flex-shrink-0" />
                  <span className="font-sans text-cream/75 group-hover:text-cream transition-colors duration-200 text-sm leading-relaxed">
                    Jl. Pamularsih No. 90/100, Gisikdrono,<br />Semarang Barat, Semarang 50149
                  </span>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/6287700303645"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppLead({ sourceLocation: "footer_phone_link" })}
                  className="flex items-center gap-3 py-3 md:py-1.5 group"
                >
                  <Phone aria-hidden="true" size={16} className="text-peach flex-shrink-0" />
                  <span className="font-sans text-cream/75 group-hover:text-cream transition-colors duration-200 text-sm">
                    0877 0030 3645
                  </span>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com/lotus_semarang"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackDirectContact("instagram", "@lotus_semarang")}
                  className="flex items-center gap-3 py-3 md:py-1.5 group"
                >
                  <Instagram aria-hidden="true" size={16} className="text-peach flex-shrink-0" />
                  <span className="font-sans text-cream/75 group-hover:text-cream transition-colors duration-200 text-sm">
                    @lotus_semarang
                  </span>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/lotusacupuncturecenter/?locale=id_ID"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackDirectContact("facebook", "Facebook Lotus")}
                  className="flex items-center gap-3 py-3 md:py-1.5 group"
                >
                  <Facebook aria-hidden="true" size={16} className="text-peach flex-shrink-0" />
                  <span className="font-sans text-cream/75 group-hover:text-cream transition-colors duration-200 text-sm">
                    Lotus Acupuncture Center
                  </span>
                </a>
              </div>

              {/* Quick WA CTA */}
              <a
                href="https://wa.me/6287700303645?text=Halo%20Lotus%2C%20saya%20ingin%20tanya-tanya%20tentang%20layanan"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppLead({ sourceLocation: "footer_quick_cta" })}
                className="inline-flex items-center gap-2 mt-6 bg-peach/20 hover:bg-peach/30 text-cream rounded-full px-5 py-2.5 text-sm font-sans font-medium transition-all duration-300"
              >
                {t("footer.askWa")}
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="font-sans text-cream/70 text-xs">
              © {year} {t("footer.rights")}
            </span>
            <span className="font-sans text-cream/70 text-xs">
              Made with ❤ in Semarang
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
