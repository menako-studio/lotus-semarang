"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import { MapPin, Clock, Phone, Instagram, CheckCircle2, MessageSquare, Send, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { trackWhatsAppLead, trackDirectContact } from "@/lib/analytics";

export function ContactSection() {
  const { t, language } = useLanguage();
  const [form, setForm] = useState({
    nama: "",
    gender: "female" as "female" | "male",
    usia: "",
    pesan: "",
  });
  const [submitted, setSubmitted] = useState(false);
  // Google Maps is a heavy third-party script: load it only when the visitor asks.
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  // The "Show map" button disappears once the map loads; move focus to the map
  // container so keyboard and screen-reader users are not dropped to <body>.
  useEffect(() => {
    if (mapLoaded) mapRef.current?.focus();
  }, [mapLoaded]);
  const [errors, setErrors] = useState<{ nama?: string; usia?: string }>({});
  const namaRef = useRef<HTMLInputElement>(null);
  const usiaRef = useRef<HTMLInputElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!form.nama.trim()) next.nama = t("contact.errName");
    if (!/\d/.test(form.usia) || form.usia.trim().length > 20) next.usia = t("contact.errAge");
    setErrors(next);
    if (next.nama) return namaRef.current?.focus();
    if (next.usia) return usiaRef.current?.focus();
    const genderLabel = form.gender === "female" ? t("contact.genderFemale") : t("contact.genderMale");

    const message =
      language === "en"
        ? `Hello Lotus Semarang! 👋\n\nI would like to consult / book a therapy session at Lotus:\n\n👤 Name: ${form.nama}\n🚻 Gender: ${genderLabel}\n🎂 Age: ${form.usia}\n${form.pesan ? `💬 Notes / Symptoms: ${form.pesan}\n` : ""}\nPlease share the available schedule. Thank you! 🙏`
        : `Halo Lotus Semarang! 👋\n\nSaya ingin konsultasi / reservasi perawatan di Lotus:\n\n👤 Nama: ${form.nama}\n🚻 Jenis Kelamin: ${genderLabel}\n🎂 Usia: ${form.usia}\n${form.pesan ? `💬 Keluhan / Catatan: ${form.pesan}\n` : ""}\nMohon info ketersediaan jadwal perawatan ya. Terima kasih! 🙏`;

    window.open(
      `https://wa.me/6287700303645?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    trackWhatsAppLead({
      sourceLocation: "contact_section_form",
      patientName: form.nama,
    });

    setSubmitted(true);
  };

  return (
    <section id="kontak" className="scroll-mt-20 py-20 lg:py-28 bg-[#FAF7F2] relative overflow-hidden" aria-labelledby="contact-heading">
      {/* Subtle decorative background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(232,228,217,0.4),transparent_50%)] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Form (7 cols) */}
          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-sage/20 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="inline-flex items-center gap-2 bg-sage-soft text-forest text-xs font-semibold px-3 py-1.5 rounded-full mb-4 border border-sage/30">
              <MessageSquare aria-hidden="true" size={14} className="text-forest" />
              <span>{t("contact.eyebrow")}</span>
            </div>

            <h2 id="contact-heading" className="font-serif text-3xl sm:text-4xl text-forest font-normal tracking-tight leading-tight mb-3">
              {t("contact.title")}
            </h2>

            <p className="font-sans text-forest/80 text-base leading-relaxed mb-8">
              {t("contact.subtitle")}
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Nama Lengkap */}
                <div>
                  <label htmlFor="contact-nama" className="block font-sans text-sm font-semibold text-forest mb-2">
                    {t("contact.nameLabel")}
                  </label>
                  <input
                    ref={namaRef}
                    type="text"
                    id="contact-nama"
                    name="nama"
                    autoComplete="name"
                    required
                    aria-invalid={!!errors.nama}
                    aria-describedby={errors.nama ? "contact-nama-error" : undefined}
                    value={form.nama}
                    onChange={handleChange}
                    placeholder={t("contact.namePlaceholder")}
                    className={`w-full px-4 py-3 rounded-xl border bg-white font-sans text-base text-forest placeholder:text-forest/60 focus:outline-none focus:ring-2 focus:ring-forest/20 focus:border-forest transition ${errors.nama ? "border-red-700" : "border-sage/40"}`}
                  />
                  {errors.nama && (
                    <p id="contact-nama-error" className="mt-1.5 font-sans text-sm text-red-700">{errors.nama}</p>
                  )}
                </div>

                {/* Row: Gender & Age */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Gender: native radios styled as segmented buttons */}
                  <fieldset>
                    <legend className="block font-sans text-sm font-semibold text-forest mb-2">
                      {t("contact.genderLabel")}
                    </legend>
                    <div className="grid grid-cols-2 gap-2">
                      {(["female", "male"] as const).map((g) => (
                        <label key={g} className="relative">
                          <input
                            type="radio"
                            name="gender"
                            value={g}
                            checked={form.gender === g}
                            onChange={() => setForm((prev) => ({ ...prev, gender: g }))}
                            className="peer sr-only"
                          />
                          <span className="flex min-h-11 items-center justify-center py-3 px-3 text-sm rounded-xl font-sans font-medium transition-all text-center border cursor-pointer bg-white text-forest/85 border-sage/40 hover:border-sage peer-checked:bg-forest peer-checked:text-cream peer-checked:border-forest peer-checked:shadow-sm peer-focus-visible:ring-2 peer-focus-visible:ring-forest peer-focus-visible:ring-offset-2">
                            {g === "female" ? t("contact.genderFemale") : t("contact.genderMale")}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {/* Age Input */}
                  <div>
                    <label htmlFor="contact-usia" className="block font-sans text-sm font-semibold text-forest mb-2">
                      {t("contact.ageLabel")}
                    </label>
                    <input
                      ref={usiaRef}
                      type="text"
                      maxLength={20}
                      id="contact-usia"
                      name="usia"
                      required
                      aria-invalid={!!errors.usia}
                      aria-describedby={["contact-usia-hint", errors.usia ? "contact-usia-error" : ""].filter(Boolean).join(" ")}
                      value={form.usia}
                      onChange={handleChange}
                      placeholder={t("contact.agePlaceholder")}
                      className={`w-full px-4 py-3 rounded-xl border bg-white font-sans text-base text-forest placeholder:text-forest/60 focus:outline-none focus:ring-2 focus:ring-forest/20 focus:border-forest transition ${errors.usia ? "border-red-700" : "border-sage/40"}`}
                    />
                    <p id="contact-usia-hint" className="mt-1.5 font-sans text-sm text-forest/80">{t("contact.ageHint")}</p>
                    {errors.usia && (
                      <p id="contact-usia-error" className="mt-1.5 font-sans text-sm text-red-700">{errors.usia}</p>
                    )}
                  </div>
                </div>

                {/* Pesan / Catatan */}
                <div>
                  <label htmlFor="contact-pesan" className="block font-sans text-sm font-semibold text-forest mb-2">
                    {t("contact.msgLabel")}
                  </label>
                  <textarea
                    id="contact-pesan"
                    name="pesan"
                    rows={3}
                    value={form.pesan}
                    onChange={handleChange}
                    placeholder={t("contact.msgPlaceholder")}
                    className="w-full px-4 py-3 rounded-xl border bg-white font-sans text-base text-forest placeholder:text-forest/60 focus:outline-none focus:ring-2 focus:ring-forest/20 focus:border-forest transition border-sage/40 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-forest hover:bg-forest/90 text-cream font-sans font-medium text-base flex items-center justify-center gap-2 shadow-sm transition-all duration-200 hover:shadow-md cursor-pointer"
                >
                  <Send aria-hidden="true" size={18} />
                  <span>{t("contact.submitBtn")}</span>
                </button>

                <p className="text-center font-sans text-sm text-forest/75">
                  {language === "en"
                    ? "Your information is confidential and used solely for medical consultation coordination."
                    : "Data Anda dijaga kerahasiaannya khusus untuk koordinasi konsultasi dan perawatan medis."}
                </p>

                {/* One flow: people who already know their date go to the booking wizard */}
                <p className="text-center font-sans text-sm text-forest/80 border-t border-sage/20 pt-5">
                  {t("contact.orBook")}{" "}
                  <Link href="/reservasi" className="font-semibold text-forest underline underline-offset-4 hover:text-blush-deep">
                    {t("contact.orBookCta")}
                  </Link>
                </p>
              </form>
            ) : (
              <div className="py-12 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 border border-emerald-100">
                  <CheckCircle2 aria-hidden="true" size={36} />
                </div>
                <h3 className="font-serif text-2xl text-forest font-semibold mb-2">
                  {t("contact.successTitle")}
                </h3>
                <p className="font-sans text-forest/80 text-sm max-w-md mb-6 leading-relaxed">
                  {t("contact.successDesc")}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl border border-sage/60 text-forest text-sm font-medium hover:bg-sage-soft transition"
                >
                  {t("contact.sendAgain")}
                </button>
              </div>
            )}
          </m.div>

          {/* Right Column: Info & Map Embed (5 cols) */}
          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Contact Info Card */}
            <div className="bg-white rounded-3xl p-8 border border-sage/20 shadow-sm">
              <h3 className="font-serif text-xl sm:text-2xl text-forest font-normal mb-6">
                {t("contact.infoTitle")}
              </h3>

              <div className="space-y-5">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-sage-soft text-forest flex items-center justify-center flex-shrink-0 border border-sage/20 mt-0.5">
                    <MapPin aria-hidden="true" size={18} />
                  </div>
                  <div>
                    <p className="font-sans text-xs font-bold uppercase tracking-wider text-forest/75 mb-0.5">
                      {t("contact.addressLabel")}
                    </p>
                    <a
                      href="https://maps.app.goo.gl/PWpA655K59Gq82Xy9"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackDirectContact("maps", "Contact Section Map Address")}
                      className="font-sans text-sm text-forest/85 hover:text-blush-deep transition-colors leading-relaxed block py-2"
                    >
                      {t("contact.addressVal")}
                    </a>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-sage-soft text-forest flex items-center justify-center flex-shrink-0 border border-sage/20 mt-0.5">
                    <Clock aria-hidden="true" size={18} />
                  </div>
                  <div>
                    <p className="font-sans text-xs font-bold uppercase tracking-wider text-forest/75 mb-0.5">
                      {t("contact.opsLabel")}
                    </p>
                    <p className="font-sans text-sm text-forest/85 leading-relaxed whitespace-pre-line">
                      {t("contact.opsVal")}
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0 border border-emerald-100 mt-0.5">
                    <Phone aria-hidden="true" size={18} />
                  </div>
                  <div>
                    <p className="font-sans text-xs font-bold uppercase tracking-wider text-forest/75 mb-0.5">
                      {t("contact.waLabel")}
                    </p>
                    <a
                      href="https://wa.me/6287700303645"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackDirectContact("phone", "Contact Section WA Direct")}
                      className="font-sans text-sm font-medium text-forest hover:text-emerald-700 transition-colors inline-flex min-h-11 items-center"
                    >
                      +62 877-0030-3645
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-700 flex items-center justify-center flex-shrink-0 border border-pink-100 mt-0.5">
                    <Instagram aria-hidden="true" size={18} />
                  </div>
                  <div>
                    <p className="font-sans text-xs font-bold uppercase tracking-wider text-forest/75 mb-0.5">
                      {t("contact.igLabel")}
                    </p>
                    <a
                      href="https://instagram.com/lotus_semarang"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackDirectContact("instagram", "Contact Section IG Direct")}
                      className="font-sans text-sm font-medium text-forest hover:text-pink-700 transition-colors inline-flex min-h-11 items-center"
                    >
                      @lotus_semarang
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct WA Button */}
              <div className="mt-7 pt-6 border-t border-sage/20">
                <a
                  href="https://wa.me/6287700303645?text=Halo%20Lotus%20Semarang%2C%20saya%20ingin%20konsultasi%20jadwal%20perawatan."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppLead({ sourceLocation: "contact_section_direct_btn" })}
                  className="w-full py-3 px-4 rounded-xl bg-sage-light/60 hover:bg-sage-light text-forest font-sans font-medium text-sm flex items-center justify-center gap-2 transition duration-200"
                >
                  <span>{t("contact.chatDirect")}</span>
                  <ArrowRight aria-hidden="true" size={16} />
                </a>
              </div>
            </div>

            {/* Map: facade, the Google Maps iframe loads only on request */}
            <div ref={mapRef} tabIndex={-1} className="bg-white rounded-3xl p-3 border border-sage/20 shadow-sm overflow-hidden focus:outline-none">
              {mapLoaded ? (
                <iframe
                  title="Lokasi Lotus Semarang"
                  src="https://maps.google.com/maps?q=Lotus+Semarang+Jl+Pamularsih+No+90&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="220"
                  style={{ border: 0, borderRadius: "1rem" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-[220px] flex-col items-center justify-center gap-4 rounded-2xl bg-sage-soft/60 px-6 text-center">
                  <MapPin aria-hidden="true" size={28} className="text-forest" />
                  <p className="font-sans text-sm text-forest/80">{t("contact.addressVal")}</p>
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="min-h-11 rounded-full border border-forest/30 bg-white px-5 font-sans text-sm font-semibold text-forest hover:border-forest"
                  >
                    {t("contact.showMap")}
                  </button>
                </div>
              )}
            </div>
          </m.div>

        </div>
      </div>
    </section>
  );
}
