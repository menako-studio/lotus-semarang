"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, CheckCircle2, Send, Sparkles, Waves, Activity, LifeBuoy } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { trackBookingStep, trackWhatsAppLead, trackServiceClick } from "@/lib/analytics";
import { OPENING_HOURS, PHONE } from "@/lib/seo";

type Gender = "female" | "male";
type FieldErrors = Partial<Record<"hari" | "jam" | "nama" | "usia" | "keluhan", string>>;

/** Local calendar date as YYYY-MM-DD (what <input type="date"> uses). */
const toYmd = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Parses YYYY-MM-DD as a local date (new Date("2026-01-05") would be UTC). */
const fromYmd = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

const inputCls =
  "w-full bg-cream-warm/50 border rounded-xl px-4 py-3.5 font-sans text-base focus:outline-none focus:border-blush-deep focus:ring-2 focus:ring-blush/30";
const labelCls = "font-sans font-bold text-sm text-espresso/80";
const errorCls = "font-sans text-sm text-red-700";

export function ReservasiClient() {
  const { t, language } = useLanguage();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    layanan: "",
    hari: "",
    jam: "",
    nama: "",
    gender: "female" as Gender,
    usia: "",
    keluhan: "",
    catatan: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});

  // After a step change, move focus to the new step's heading so screen-reader
  // and keyboard users land on the content that just appeared. A callback ref
  // is used because AnimatePresence mounts the new step after the old one exits.
  const focusHeadingOnMount = useRef(false);
  const headingRef = (el: HTMLHeadingElement | null) => {
    if (el && focusHeadingOnMount.current) {
      focusHeadingOnMount.current = false;
      el.focus();
    }
  };

  const layananList = [
    { id: "akupunktur", label: language === "id" ? "Akupunktur" : "Acupuncture", Icon: Sparkles, color: "border-blush/30 hover:bg-blush-soft/60" },
    { id: "hidroterapi", label: language === "id" ? "Hidroterapi" : "Hydrotherapy", Icon: Waves, color: "border-hydro/30 hover:bg-hydro-soft/60" },
    { id: "fisioterapi", label: language === "id" ? "Fisioterapi" : "Physiotherapy", Icon: Activity, color: "border-sage/30 hover:bg-sage-soft/60" },
    { id: "swim-course", label: "Swim Course", Icon: LifeBuoy, color: "border-sand/40 hover:bg-sand-soft/60" },
  ];

  // Hourly slots from opening time up to the last full hour before closing.
  const jamList = Array.from(
    { length: parseInt(OPENING_HOURS.closes) - parseInt(OPENING_HOURS.opens) },
    (_, i) => `${String(parseInt(OPENING_HOURS.opens) + i).padStart(2, "0")}.00`
  );

  const stepNames: string[] = t("bookingFlow.stepNames") || [];
  const todayYmd = toYmd(new Date());
  const timezone = language === "id" ? "WIB" : "GMT+7";
  const genderLabel = (g: Gender) => (g === "female" ? t("bookingFlow.genderFemale") : t("bookingFlow.genderMale"));
  const formatDate = (ymd: string) =>
    ymd
      ? new Intl.DateTimeFormat(language === "id" ? "id-ID" : "en-GB", { dateStyle: "full" }).format(fromYmd(ymd))
      : "";

  const dateError = (ymd: string): string | undefined => {
    if (!ymd) return t("bookingFlow.errDate");
    if (ymd < todayYmd) return t("bookingFlow.errPast");
    if (fromYmd(ymd).getDay() === 0) return t("bookingFlow.errSunday");
    return undefined;
  };

  const goTo = (next: number, service: string = formData.layanan) => {
    focusHeadingOnMount.current = true;
    setErrors({});
    if (next > step) trackBookingStep(next, stepNames[next - 1] || `Step ${next}`, service);
    setStep(next);
  };

  // `service` is passed explicitly when the step change happens in the same
  // click that sets it; otherwise state still holds the previous value.
  const nextStep = (service: string = formData.layanan) => goTo(Math.min(step + 1, 4), service);
  const prevStep = () => goTo(Math.max(step - 1, 1));

  /** Shows errors, focuses the first invalid field, and reports whether the step is valid. */
  const validate = (found: FieldErrors, order: (keyof FieldErrors)[]) => {
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) document.getElementById(`booking-${first}`)?.focus();
    return !first;
  };

  const handleSelectLayanan = (id: string) => {
    setFormData((prev) => ({ ...prev, layanan: id }));
    const selected = layananList.find((l) => l.id === id);
    if (selected) trackServiceClick(id, selected.label, "reservasi_wizard");
    nextStep(id);
  };

  const handleDateChange = (hari: string) => {
    setFormData((prev) => ({ ...prev, hari }));
    // Validate as soon as a full date is picked, so a Sunday is flagged right away.
    setErrors((prev) => ({ ...prev, hari: hari ? dateError(hari) : undefined }));
  };

  const handleStep2Next = () => {
    const found: FieldErrors = { hari: dateError(formData.hari), jam: formData.jam ? undefined : t("bookingFlow.errTime") };
    if (validate(found, ["hari", "jam"])) nextStep();
  };

  const handleStep3Next = () => {
    const found: FieldErrors = {
      nama: formData.nama.trim() ? undefined : t("bookingFlow.errName"),
      usia: /\d/.test(formData.usia) && formData.usia.trim().length <= 20 ? undefined : t("bookingFlow.errAge"),
      keluhan: formData.keluhan.trim() ? undefined : t("bookingFlow.errComplaint"),
    };
    if (validate(found, ["nama", "usia", "keluhan"])) nextStep();
  };

  const handleSendWhatsApp = () => {
    const formattedLayanan = layananList.find((l) => l.id === formData.layanan)?.label || formData.layanan;

    // Trigger GA4 & GTM high value conversion lead
    trackWhatsAppLead({
      service: formattedLayanan,
      sourceLocation: "reservasi_wizard_submit",
      bookingDate: formData.hari,
      bookingTime: formData.jam,
      patientName: formData.nama,
    });

    const text = `${t("bookingFlow.waMessage.intro")}

- *${t("bookingFlow.waMessage.service")}*: ${formattedLayanan}
- *${t("bookingFlow.waMessage.date")}*: ${formatDate(formData.hari)}
- *${t("bookingFlow.waMessage.time")}*: ${formData.jam} ${timezone}
- *${t("bookingFlow.waMessage.name")}*: ${formData.nama}
- *${t("bookingFlow.waMessage.gender")}*: ${genderLabel(formData.gender)}
- *${t("bookingFlow.waMessage.age")}*: ${formData.usia}
- *${t("bookingFlow.waMessage.complaint")}*: ${formData.keluhan || "-"}
- *${t("bookingFlow.waMessage.notes")}*: ${formData.catatan || "-"}

${t("bookingFlow.waMessage.outro")}`;

    window.open(`https://wa.me/${PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank");
  };

  /** aria wiring for a field and its (optional) error message. */
  const fieldA11y = (key: keyof FieldErrors, hintId?: string) => ({
    id: `booking-${key}`,
    "aria-invalid": !!errors[key],
    "aria-describedby": [hintId, errors[key] ? `booking-${key}-error` : undefined].filter(Boolean).join(" ") || undefined,
  });
  // A plain function (not a component) so the <p role="alert"> keeps its identity
  // across renders and screen readers announce an error once, not on every keystroke.
  const errorText = (field: keyof FieldErrors) =>
    errors[field] ? (
      <p id={`booking-${field}-error`} role="alert" className={errorCls}>
        {errors[field]}
      </p>
    ) : null;
  const clearError = (field: keyof FieldErrors) => setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));

  const stepMotion = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
    transition: { duration: 0.3 },
  };
  const stepHeadingCls = "font-display font-bold text-espresso text-xl lg:text-2xl text-center mb-2 focus:outline-none";
  const backBtnCls = "flex items-center gap-1.5 min-h-11 px-2 font-sans font-bold text-sm text-espresso/75 hover:text-espresso";

  return (
    <div className="min-h-screen bg-white text-espresso">
      <section className="pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="container-wellness max-w-3xl">

          {/* Header */}
          <div className="enter text-center mb-12">
            <span className="tag-pill bg-blush/20 text-lotus-deep font-bold text-xs uppercase tracking-wider mb-4 inline-block border border-blush/20">
              {t("bookingFlow.tag")}
            </span>
            <h1 className="font-display font-black text-espresso text-4xl lg:text-6xl tracking-tight mb-3">
              {t("bookingFlow.title")}
            </h1>
            <p className="font-sans text-espresso/75 text-base">
              {t("bookingFlow.subtitle")}
            </p>
          </div>

          {/* Stepper: named steps, current one marked for assistive tech */}
          <ol className="flex justify-between items-start mb-10 relative">
            <div aria-hidden="true" className="absolute left-5 right-5 top-5 h-0.5 bg-espresso/10 z-0 -translate-y-1/2" />
            <div
              aria-hidden="true"
              className="absolute left-5 top-5 h-0.5 bg-blush z-0 -translate-y-1/2 transition-all duration-500"
              style={{ width: `calc((100% - 2.5rem) * ${(step - 1) / 3})` }}
            />
            {[1, 2, 3, 4].map((s) => (
              <li
                key={s}
                aria-current={s === step ? "step" : undefined}
                className="relative z-10 flex flex-col items-center gap-2 w-16 sm:w-24 text-center"
              >
                <span
                  className={`w-10 h-10 rounded-full font-display font-black text-sm flex items-center justify-center border-2 transition-all duration-300 ${
                    s < step
                      ? "bg-blush-deep border-blush-deep text-white"
                      : s === step
                      ? "bg-white border-blush-deep text-blush-deep scale-110 shadow-warm-lg"
                      : "bg-white border-espresso/15 text-espresso/75"
                  }`}
                >
                  {s}
                </span>
                <span className={`font-sans text-xs leading-tight ${s === step ? "font-bold text-espresso" : "text-espresso/75"}`}>
                  {stepNames[s - 1]}
                </span>
              </li>
            ))}
          </ol>

          {/* Wizard Card */}
          <div className="bg-white border border-espresso/5 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 lg:p-12 shadow-warm-lg overflow-hidden">
            {/* initial={false}: step 1 is in the server HTML at full opacity; only step changes animate. */}
            <AnimatePresence mode="wait" initial={false}>
              {/* STEP 1: PILIH LAYANAN */}
              {step === 1 && (
                <motion.div key="step1" className="flex flex-col gap-6" {...stepMotion}>
                  <h2 ref={headingRef} tabIndex={-1} className={stepHeadingCls}>
                    {t("bookingFlow.step1Title")}
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {layananList.map(({ id, label, Icon, color }) => (
                      <button
                        type="button"
                        key={id}
                        onClick={() => handleSelectLayanan(id)}
                        aria-pressed={formData.layanan === id}
                        className={`flex items-center gap-4 p-5 rounded-2xl border text-left transition-all duration-300 hover:scale-[1.02] ${
                          formData.layanan === id ? "border-blush bg-blush-soft/60 shadow-warm" : "border-espresso/5 bg-white shadow-sm"
                        } ${color}`}
                      >
                        <span className="w-11 h-11 rounded-xl bg-cream-warm flex items-center justify-center text-espresso">
                          <Icon size={20} />
                        </span>
                        <span className="font-sans font-bold text-base text-espresso leading-snug">{label}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 2: DETAIL WAKTU */}
              {step === 2 && (
                <motion.div key="step2" className="flex flex-col gap-6" {...stepMotion}>
                  <h2 ref={headingRef} tabIndex={-1} className={stepHeadingCls}>
                    {t("bookingFlow.step2Title")}
                  </h2>

                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Date */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="booking-hari" className={labelCls}>
                        {t("bookingFlow.step2LabelDay")}
                      </label>
                      <input
                        type="date"
                        min={todayYmd}
                        value={formData.hari}
                        onChange={(e) => handleDateChange(e.target.value)}
                        className={`${inputCls} ${errors.hari ? "border-red-700" : "border-espresso/15"}`}
                        {...fieldA11y("hari", "booking-hari-hint")}
                      />
                      {errorText("hari")}
                      <span id="booking-hari-hint" className="font-sans text-sm text-espresso/75">
                        {t("bookingFlow.step2Notice")}
                      </span>
                    </div>

                    {/* Time slots: native radios in a labelled group */}
                    <div className="flex flex-col gap-3">
                      <span id="booking-jam-label" className={labelCls}>
                        {t("bookingFlow.step2LabelTime")}
                      </span>
                      <div
                        role="radiogroup"
                        aria-labelledby="booking-jam-label"
                        aria-describedby={errors.jam ? "booking-jam-error" : undefined}
                        className="grid grid-cols-3 gap-2"
                      >
                        {jamList.map((jam, i) => (
                          <label key={jam} className="relative">
                            <input
                              type="radio"
                              name="jam"
                              value={jam}
                              id={i === 0 ? "booking-jam" : undefined}
                              checked={formData.jam === jam}
                              onChange={() => {
                                setFormData((prev) => ({ ...prev, jam }));
                                setErrors((prev) => ({ ...prev, jam: undefined }));
                              }}
                              className="peer sr-only"
                            />
                            <span className="flex min-h-11 items-center justify-center rounded-xl border text-center font-sans text-sm font-bold cursor-pointer transition-all duration-200 border-espresso/15 bg-white hover:border-blush/60 peer-checked:bg-espresso peer-checked:border-espresso peer-checked:text-white peer-checked:shadow-warm peer-focus-visible:ring-2 peer-focus-visible:ring-blush-deep peer-focus-visible:ring-offset-2">
                              {jam}
                            </span>
                          </label>
                        ))}
                      </div>
                      {errorText("jam")}
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-8 pt-6 border-t border-espresso/5">
                    <button type="button" onClick={prevStep} className={backBtnCls}>
                      <ChevronLeft aria-hidden="true" size={16} /> {t("bookingFlow.prev")}
                    </button>
                    <button type="button" onClick={handleStep2Next} className="btn-pill-dark px-6 py-3 text-sm font-bold">
                      {t("bookingFlow.next")} <ChevronRight aria-hidden="true" size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: DATA PASIEN (same fields as the contact form) */}
              {step === 3 && (
                <motion.div key="step3" className="flex flex-col gap-6" {...stepMotion}>
                  <h2 ref={headingRef} tabIndex={-1} className={stepHeadingCls}>
                    {t("bookingFlow.step3Title")}
                  </h2>

                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="booking-nama" className={labelCls}>
                        {t("bookingFlow.step3LabelName")}
                      </label>
                      <input
                        type="text"
                        autoComplete="name"
                        placeholder={t("bookingFlow.step3PlaceholderName")}
                        value={formData.nama}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, nama: e.target.value }));
                          clearError("nama");
                        }}
                        className={`${inputCls} ${errors.nama ? "border-red-700" : "border-espresso/15"}`}
                        {...fieldA11y("nama")}
                      />
                      {errorText("nama")}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <fieldset className="flex flex-col gap-1.5">
                        <legend className={`${labelCls} mb-1.5`}>{t("bookingFlow.step3LabelGender")}</legend>
                        <div className="grid grid-cols-2 gap-2">
                          {(["female", "male"] as const).map((g) => (
                            <label key={g} className="relative">
                              <input
                                type="radio"
                                name="booking-gender"
                                value={g}
                                checked={formData.gender === g}
                                onChange={() => setFormData((prev) => ({ ...prev, gender: g }))}
                                className="peer sr-only"
                              />
                              <span className="flex min-h-11 items-center justify-center rounded-xl border px-3 py-3 font-sans text-sm font-semibold cursor-pointer transition-all border-espresso/15 bg-white hover:border-blush/60 peer-checked:bg-espresso peer-checked:border-espresso peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-blush-deep peer-focus-visible:ring-offset-2">
                                {genderLabel(g)}
                              </span>
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="booking-usia" className={labelCls}>
                          {t("bookingFlow.step3LabelAge")}
                        </label>
                        <input
                          type="text"
                          maxLength={20}
                          placeholder={t("bookingFlow.step3PlaceholderAge")}
                          value={formData.usia}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, usia: e.target.value }));
                            clearError("usia");
                          }}
                          className={`${inputCls} ${errors.usia ? "border-red-700" : "border-espresso/15"}`}
                          {...fieldA11y("usia", "booking-usia-hint")}
                        />
                        {errorText("usia")}
                        <span id="booking-usia-hint" className="font-sans text-sm text-espresso/75">
                          {t("bookingFlow.ageHint")}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="booking-keluhan" className={labelCls}>
                        {t("bookingFlow.step3LabelComplaint")}
                      </label>
                      <textarea
                        rows={3}
                        placeholder={t("bookingFlow.step3PlaceholderComplaint")}
                        value={formData.keluhan}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, keluhan: e.target.value }));
                          clearError("keluhan");
                        }}
                        className={`${inputCls} resize-none ${errors.keluhan ? "border-red-700" : "border-espresso/15"}`}
                        {...fieldA11y("keluhan")}
                      />
                      {errorText("keluhan")}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="booking-catatan" className={labelCls}>
                        {t("bookingFlow.step3LabelNotes")}
                      </label>
                      <input
                        id="booking-catatan"
                        type="text"
                        placeholder={t("bookingFlow.step3PlaceholderNotes")}
                        value={formData.catatan}
                        onChange={(e) => setFormData((prev) => ({ ...prev, catatan: e.target.value }))}
                        className={`${inputCls} border-espresso/15`}
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-8 pt-6 border-t border-espresso/5">
                    <button type="button" onClick={prevStep} className={backBtnCls}>
                      <ChevronLeft aria-hidden="true" size={16} /> {t("bookingFlow.prev")}
                    </button>
                    <button type="button" onClick={handleStep3Next} className="btn-pill-dark px-6 py-3 text-sm font-bold">
                      {t("bookingFlow.next")} <ChevronRight aria-hidden="true" size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 4: KONFIRMASI */}
              {step === 4 && (
                <motion.div key="step4" className="flex flex-col gap-6 text-center" {...stepMotion}>
                  <div className="w-16 h-16 rounded-full bg-sage-soft text-forest flex items-center justify-center mx-auto mb-2 border border-sage/30">
                    <CheckCircle2 aria-hidden="true" size={32} />
                  </div>

                  <div>
                    <h2 ref={headingRef} tabIndex={-1} className={`${stepHeadingCls} mb-1`}>
                      {t("bookingFlow.step4Title")}
                    </h2>
                    <p className="font-sans text-espresso/75 text-sm">{t("bookingFlow.step4Subtitle")}</p>
                  </div>

                  {/* Summary */}
                  <dl className="bg-cream-warm/60 rounded-2xl p-6 text-left border border-espresso/5 flex flex-col gap-3 font-sans text-sm shadow-warm">
                    {[
                      [t("bookingFlow.summaryService"), layananList.find((l) => l.id === formData.layanan)?.label],
                      [t("bookingFlow.summarySchedule"), formatDate(formData.hari)],
                      [t("bookingFlow.summaryTime"), `${formData.jam} ${timezone}`],
                      [t("bookingFlow.summaryPatient"), formData.nama],
                      [t("bookingFlow.summaryGender"), genderLabel(formData.gender)],
                      [t("bookingFlow.summaryAge"), formData.usia],
                    ].map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-4 border-b border-espresso/5 pb-2">
                        <dt className="text-espresso/75">{label}</dt>
                        <dd className="font-bold text-espresso text-right">{value}</dd>
                      </div>
                    ))}
                    <div className="flex flex-col gap-1">
                      <dt className="text-espresso/75">{t("bookingFlow.summaryComplaint")}</dt>
                      <dd className="font-medium text-espresso bg-white p-2.5 rounded-lg border border-espresso/5 text-sm">
                        {formData.keluhan}
                      </dd>
                    </div>
                    {formData.catatan && (
                      <div className="flex flex-col gap-1">
                        <dt className="text-espresso/75">{t("bookingFlow.summaryNotes")}</dt>
                        <dd className="font-medium text-espresso bg-white p-2.5 rounded-lg border border-espresso/5 text-sm">
                          {formData.catatan}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-col-reverse sm:flex-row justify-between items-center gap-4 mt-6 pt-6 border-t border-espresso/5">
                    <button type="button" onClick={prevStep} className={`${backBtnCls} justify-center w-full sm:w-auto`}>
                      <ChevronLeft aria-hidden="true" size={16} /> {t("bookingFlow.prev")}
                    </button>
                    <button
                      type="button"
                      onClick={handleSendWhatsApp}
                      className="btn-pill w-full sm:w-auto justify-center px-8 py-3.5 text-base font-bold bg-forest-500 hover:bg-forest-600 text-cream shadow-warm"
                    >
                      <Send aria-hidden="true" size={16} />
                      {t("bookingFlow.sendWhatsApp")}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
