"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { Modal } from "@/components/Modal";
import { trackEvent } from "@/lib/analytics";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen]         = useState(false);
  const [isLayananOpen, setIsLayananOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const layananButtonRef = useRef<HTMLButtonElement>(null);
  const lastPointer = useRef<string>("mouse");
  const hoverOpened = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const layananItems = [
    { label: t("services.akupunktur.name"), href: "/layanan/akupunktur" },
    { label: t("services.hidroterapi.name"), href: "/layanan/hidroterapi" },
    { label: t("services.fisioterapi.name"), href: "/layanan/fisioterapi" },
    { label: t("services.swimCourse.name"), href: "/layanan/swim-course" },
  ];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLanguageChange = (newLang: "id" | "en") => {
    setLanguage(newLang);
    trackEvent("change_language", { language: newLang });
  };

  // Plain JSX, not a component: a component defined here would remount (and drop
  // keyboard focus) on every Navbar re-render, e.g. when the language changes.
  const languageSelector = (
    <div role="group" aria-label={t("a11y.language")} className="flex items-center bg-espresso/5 rounded-full p-0.5 border border-espresso/10">
      <button
        type="button"
        lang="id"
        aria-pressed={language === "id"}
        onClick={() => handleLanguageChange("id")}
        className={`min-w-11 h-11 md:min-w-9 md:h-8 px-2 text-xs font-bold rounded-full transition-all duration-300 ${
          language === "id"
            ? "bg-espresso text-cream shadow-sm"
            : "text-espresso/75 hover:text-espresso"
        }`}
      >
        ID
      </button>
      <button
        type="button"
        lang="en"
        aria-pressed={language === "en"}
        onClick={() => handleLanguageChange("en")}
        className={`min-w-11 h-11 md:min-w-9 md:h-8 px-2 text-xs font-bold rounded-full transition-all duration-300 ${
          language === "en"
            ? "bg-espresso text-cream shadow-sm"
            : "text-espresso/75 hover:text-espresso"
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <>
      {/* ── Main Navbar ── */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-warm py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="container-wellness flex items-center justify-between">

          {/* Logo / Brand Name */}
          <Link href="/" className="group flex items-center gap-3" aria-label={t("a11y.home")}>
            <div className="relative w-[165px] h-[70px] md:w-[195px] md:h-[82px] transition-all duration-300">
              <Image
                src="/logo.png"
                alt=""
                fill
                priority
                sizes="(max-width: 768px) 165px, 195px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav aria-label={t("a11y.mainMenu")} className="hidden md:flex items-center gap-8">
            <Link
              href="/tentang-kami"
              className="font-sans text-sm font-semibold text-espresso/85 hover:text-blush-deep transition-colors duration-200 relative group"
            >
              {t("navbar.tentangKami")}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-blush rounded-full group-hover:w-full transition-all duration-300" />
            </Link>

            {/* Layanan Dropdown: hover for mouse, click/Enter/Space for everyone, Esc to close */}
            <div
              className="relative"
              // Hover is for real mice only: touch devices fire synthetic mouse events
              // right after a tap, which used to close the menu again immediately.
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                clearTimeout(closeTimer.current);
                hoverOpened.current = true;
                setIsLayananOpen(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== "mouse") return;
                hoverOpened.current = false;
                // Grace period so a slightly diagonal move toward a child doesn't close the menu.
                clearTimeout(closeTimer.current);
                closeTimer.current = setTimeout(() => setIsLayananOpen(false), 250);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsLayananOpen(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape" && isLayananOpen) {
                  setIsLayananOpen(false);
                  layananButtonRef.current?.focus();
                }
              }}
            >
              <button
                ref={layananButtonRef}
                type="button"
                aria-expanded={isLayananOpen}
                aria-controls="layanan-menu"
                onPointerDown={(e) => {
                  lastPointer.current = e.pointerType;
                }}
                onClick={(e) => {
                  const keyboard = e.detail === 0;
                  if (!keyboard && lastPointer.current === "mouse") return setIsLayananOpen(true); // already opened by hover
                  // Keyboard right after hovering keeps it open; otherwise toggle.
                  const keepOpen = keyboard && hoverOpened.current; // read now: the updater below runs later
                  hoverOpened.current = false;
                  setIsLayananOpen((open) => (keepOpen ? true : !open));
                }}
                className="flex items-center gap-1 font-sans text-sm font-semibold text-espresso/85 hover:text-blush-deep py-2 transition-colors duration-200"
              >
                {t("navbar.layanan")} <ChevronDown aria-hidden="true" size={14} className={`transition-transform duration-200 ${isLayananOpen ? "rotate-180 text-blush-deep" : ""}`} />
              </button>
              <div
                id="layanan-menu"
                hidden={!isLayananOpen}
                className="dropdown-panel absolute top-full left-0 w-60 pt-3 z-50 flex-col"
              >
                {/* pt-3 above is a hover bridge: no dead gap between trigger and card */}
                <div className="bg-white border border-espresso/5 rounded-2xl shadow-warm-lg p-2 flex flex-col">
                  {layananItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsLayananOpen(false)}
                      className="block font-sans text-sm font-semibold text-espresso/80 hover:text-blush-deep hover:bg-blush-soft/60 px-4 py-3 rounded-xl transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/#kontak"
              className="font-sans text-sm font-semibold text-espresso/85 hover:text-blush-deep transition-colors duration-200 relative group"
            >
              {t("navbar.kontak")}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-blush rounded-full group-hover:w-full transition-all duration-300" />
            </Link>
          </nav>

          {/* CTA + Language Selector + Mobile Toggle */}
          <div className="flex items-center gap-3">
            {languageSelector}
            <Link
              href="/reservasi"
              onClick={() => trackEvent("click_cta", { cta_name: "Navbar Reservasi", cta_location: "header" })}
              className="hidden sm:inline-flex btn-pill-dark text-xs px-6 py-3 font-bold shadow-warm"
            >
              {t("navbar.reservasi")}
            </Link>
            <button
              type="button"
              className="md:hidden w-11 h-11 flex items-center justify-center rounded-full hover:bg-blush/20 transition-colors text-espresso"
              onClick={() => setIsOpen(true)}
              aria-label={t("navbar.bukaMenu")}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <Menu aria-hidden="true" size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu: native modal dialog (Esc, focus trap, focus return) ── */}
      <Modal open={isOpen} onClose={() => setIsOpen(false)} label={t("a11y.mainMenu")} className="overflow-y-auto">
        <div id="mobile-menu" className="flex flex-col w-full min-h-full bg-white px-6 pb-10">
          <div className="flex items-center justify-between py-4">
            <div className="relative w-[165px] h-[70px]">
              <Image src="/logo.png" alt="" fill sizes="165px" className="object-contain object-left" />
            </div>
            <button
              type="button"
              autoFocus
              onClick={() => setIsOpen(false)}
              aria-label={t("navbar.tutupMenu")}
              className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-blush/20 transition-colors text-espresso"
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>

          <nav aria-label={t("a11y.mainMenu")} className="flex flex-col gap-3 mt-6">
            <Link
              href="/tentang-kami"
              onClick={() => setIsOpen(false)}
              className="py-1 font-display text-2xl font-bold text-espresso hover:text-blush-deep transition-colors"
            >
              {t("navbar.tentangKami")}
            </Link>

            <div className="h-px bg-espresso/5 my-1" />

            <span className="text-xs font-bold text-espresso/75 tracking-wider uppercase">
              {t("navbar.layanan")}
            </span>
            {layananItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="py-1 font-display text-xl font-bold text-espresso/85 hover:text-blush-deep transition-colors pl-2"
              >
                {item.label}
              </Link>
            ))}

            <div className="h-px bg-espresso/5 my-1" />

            <Link
              href="/#kontak"
              onClick={() => setIsOpen(false)}
              className="py-1 font-display text-2xl font-bold text-espresso hover:text-blush-deep transition-colors"
            >
              {t("navbar.kontak")}
            </Link>
          </nav>

          <div className="mt-auto pt-10 flex flex-col gap-4">
            <Link
              href="/reservasi"
              onClick={() => {
                setIsOpen(false);
                trackEvent("click_cta", { cta_name: "Mobile Menu Reservasi", cta_location: "mobile_drawer" });
              }}
              className="btn-pill-dark w-full justify-center py-4 font-bold shadow-warm"
            >
              {t("navbar.reservasi")}
            </Link>
            <p className="text-center text-xs text-espresso/75 font-sans">
              {t("navbar.address")}
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
}
