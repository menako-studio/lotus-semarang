"use client";

import { usePathname } from "next/navigation";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { trackEvent, trackWhatsAppLead } from "@/lib/analytics";
import { PHONE } from "@/lib/seo";

/**
 * Mobile only: the two conversion actions stay one tap away on every page.
 * The footer reserves matching space at the bottom so nothing is covered.
 */
export function MobileCtaBar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const onBookingPage = pathname === "/reservasi";
  const waHref = `https://wa.me/${PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(t("mobileCta.waText"))}`;

  return (
    <nav
      aria-label={t("a11y.quickActions")}
      data-mobile-cta
      className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-espresso/10 bg-white/95 backdrop-blur-md px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
    >
      <div className="flex gap-3">
        {!onBookingPage && (
          <a
            href="/reservasi"
            onClick={() => trackEvent("click_cta", { cta_name: "Mobile Bar Reservasi", cta_location: "mobile_sticky_bar" })}
            className="btn-pill-dark flex-1 justify-center gap-2 py-3 text-sm font-bold"
          >
            <CalendarCheck aria-hidden="true" size={18} />
            {t("mobileCta.reservasi")}
          </a>
        )}
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppLead({ sourceLocation: "mobile_sticky_bar" })}
          className="btn-pill flex-1 justify-center gap-2 py-3 text-sm font-bold bg-forest-500 text-cream"
        >
          <MessageCircle aria-hidden="true" size={18} />
          {t("mobileCta.whatsapp")}
        </a>
      </div>
    </nav>
  );
}
