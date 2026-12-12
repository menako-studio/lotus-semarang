"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { X, ZoomIn, Images, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { Modal } from "@/components/Modal";

interface GalleryPhoto {
  src: string;
  alt: string;
  category: "fasilitas" | "tim" | "akupunktur" | "hidroterapi" | "fisioterapi" | "swim";
  title: string;
}

const allPhotos: GalleryPhoto[] = [
  // Fasilitas
  {
    src: "/images/lotus_interior_reception_greeting_staff.jpg",
    alt: "Lobi & Resepsionis Ramah Lotus Semarang",
    category: "fasilitas",
    title: "Lobi & Resepsionis",
  },
  {
    src: "/images/kolam.jpg",
    alt: "Kolam Hidroterapi & Renang Privat Lotus Semarang",
    category: "fasilitas",
    title: "Area Kolam Privat Semi-Outdoor",
  },
  {
    src: "/images/memoria.jpg",
    alt: "Tim terapis dan staf Lotus Semarang berseragam biru berfoto bersama",
    category: "tim",
    title: "Tim Lotus Semarang",
  },

  // Akupunktur
  {
    src: "/images/lotus_tools_acupuncture_needles_steel_jar.jpg",
    alt: "Peralatan Jarum Akupunktur Steril Sekali Pakai",
    category: "akupunktur",
    title: "Jarum Akupunktur Steril Sekali Pakai",
  },
  {
    src: "/images/lotus_treatment_body_back_acupuncture_female.jpg",
    alt: "Sesi Akupunktur Punggung & Relaksasi Saraf",
    category: "akupunktur",
    title: "Sesi Akupunktur Tubuh",
  },
  {
    src: "/images/lotus_equipment_kwd808_electro_acupuncture.jpg",
    alt: "Alat Elektroakupunktur Modern",
    category: "akupunktur",
    title: "Elektroakupunktur Modern",
  },
  {
    src: "/images/1669871798393.jpg",
    alt: "Sesi Perawatan Akupunktur Lotus Semarang",
    category: "akupunktur",
    title: "Sesi Terapi Akupunktur",
  },
  {
    src: "/images/lotus_treatment_body_acupuncture_macro_needle.jpg",
    alt: "Detail Penjaruman Akupunktur Presisi",
    category: "akupunktur",
    title: "Stimulasi Titik Akupunktur",
  },

  // Hidroterapi
  {
    src: "/images/lotus_treatment_hydro_female_hijab_float_front.jpg",
    alt: "Terapi Air Privat Didampingi Fisioterapis",
    category: "hidroterapi",
    title: "Terapi Air Privat 1:1",
  },
  {
    src: "/images/lotus_treatment_hydro_adult_float_therapy_therapist.jpg",
    alt: "Pendampingan Latihan Gerak di Kolam",
    category: "hidroterapi",
    title: "Pendampingan Gerak Air",
  },
  {
    src: "/images/lotus_treatment_hydro_patient_floating_alone.jpg",
    alt: "Relaksasi Daya Apung Air Hidroterapi",
    category: "hidroterapi",
    title: "Relaksasi Daya Apung Air",
  },
  {
    src: "/images/lotus_treatment_hydro_adult_dumbbell_therapy.jpg",
    alt: "Latihan Beban Ringan Air Kolam Terapi",
    category: "hidroterapi",
    title: "Latihan Penguatan di Air",
  },

  // Fisioterapi
  {
    src: "/images/lotus_treatment_physio_child_exercise_ball.jpg",
    alt: "Fisioterapi Anak & Stimulasi Tumbuh Kembang",
    category: "fisioterapi",
    title: "Fisioterapi Tumbuh Kembang Anak",
  },
  {
    src: "/images/lotus_treatment_physio_adult_ball_exercise_close.jpg",
    alt: "Latihan Penguatan Otot & Keseimbangan",
    category: "fisioterapi",
    title: "Latihan Mobilitas & Keseimbangan",
  },
  {
    src: "/images/lotus_treatment_physio_kinesio_tape_knee.jpg",
    alt: "Pemasangan Taping Medis untuk Perlindungan Sendi",
    category: "fisioterapi",
    title: "Taping Medis & Perlindungan Sendi",
  },

  // Swim Course
  {
    src: "/images/swim_anak.jpg",
    alt: "Latihan Renang Privat Anak Lotus Semarang",
    category: "swim",
    title: "Renang Privat Anak",
  },
  {
    src: "/images/swimming-course-lansia.jpg",
    alt: "Kelas Renang Privat Anak, Dewasa, hingga Lansia",
    category: "swim",
    title: "Renang Privat Lansia & Dewasa",
  },
  {
    src: "/images/swimming-course-lansia-2.jpg",
    alt: "Suasana Hangat & Terbimbing di Kolam Renang",
    category: "swim",
    title: "Bimbingan Instruktur Berpengalaman",
  },
  {
    src: "/images/lotus_treatment_hydro_elderly_hijab_smile_edge.jpg",
    alt: "Aktivitas Air Menyenangkan & Bebas Khawatir",
    category: "swim",
    title: "Aktivitas Air Nyaman & Privat",
  },
];

export function GallerySection() {
  const { t, language } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("semua");
  const [lightboxImg, setLightboxImg] = useState<GalleryPhoto | null>(null);

  const previewPhotos = allPhotos.slice(0, 4);

  const categories = [
    { id: "semua", label: language === "en" ? "All Photos" : "Semua" },
    { id: "fasilitas", label: language === "en" ? "Facilities" : "Fasilitas" },
    { id: "tim", label: language === "en" ? "Our Team" : "Tim" },
    { id: "akupunktur", label: language === "en" ? "Acupuncture" : "Akupunktur" },
    { id: "hidroterapi", label: language === "en" ? "Hydrotherapy" : "Hidroterapi" },
    { id: "fisioterapi", label: language === "en" ? "Physiotherapy" : "Fisioterapi" },
    { id: "swim", label: language === "en" ? "Swim Course" : "Swim Course" },
  ];

  const filteredPhotos =
    selectedCategory === "semua"
      ? allPhotos
      : allPhotos.filter((p) => p.category === selectedCategory);

  return (
    <section className="section-pad bg-cream-warm/40 border-y border-espresso/5">
      <div className="container-wellness">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <motion.span
            className="inline-block mb-4 text-xs font-bold tracking-wider uppercase border tag-pill bg-blush/20 text-blush-deep border-blush/20"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {t("gallery.tagline")}
          </motion.span>
          <motion.h2
            className="font-display font-black text-espresso text-3xl md:text-5xl leading-tight tracking-tight"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t("gallery.title")}
          </motion.h2>
        </div>

        {/* Initial Preview Grid (4 Curated Photos) */}
        <div data-gallery-preview className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
          {previewPhotos.map((img, idx) => (
            <motion.button
              type="button"
              key={img.src}
              onClick={() => setLightboxImg(img)}
              aria-label={`${t("a11y.openPhoto")}: ${img.title}`}
              className="relative block w-full rounded-3xl overflow-hidden aspect-square img-zoom shadow-warm cursor-pointer group border border-espresso/5"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
                quality={80}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex items-end p-4 text-left">
                <p className="text-white text-sm font-semibold">{img.title}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* [Lihat Foto Lainnya] CTA Button */}
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="btn-pill-dark inline-flex items-center gap-2.5 px-8 py-3.5 text-sm font-bold shadow-warm hover:scale-105 transition-all"
          >
            <Images aria-hidden="true" size={16} />
            <span>{language === "en" ? "View More Photos" : "Lihat Foto Lainnya"}</span>
            <ChevronRight aria-hidden="true" size={16} />
          </button>
        </div>
      </div>

      {/* ── Expandable Modal Gallery ── */}
      <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)} labelledBy="gallery-title" className="items-center justify-center p-4 sm:p-6">
            <div
              className="bg-white w-full max-w-5xl max-h-[90vh] rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border border-espresso/10"
            >
              {/* Modal Top Header */}
              <div className="p-6 md:p-8 border-b border-espresso/10 flex items-center justify-between bg-cream">
                <div>
                  <h2 id="gallery-title" className="font-display font-black text-espresso text-2xl md:text-3xl">
                    {language === "en" ? "Lotus Photo Gallery" : "Galeri Foto Lotus"}
                  </h2>
                  <p className="font-sans text-sm text-espresso/75 mt-1">
                    {language === "en"
                      ? "Explore our clean clinical facilities, acupuncture, hydrotherapy, physiotherapy, and swimming courses."
                      : "Eksplorasi fasilitas klinis, akupunktur, hidroterapi, fisioterapi, dan swim course kami."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-11 h-11 flex-shrink-0 rounded-full bg-espresso/5 hover:bg-espresso/10 flex items-center justify-center text-espresso transition-colors"
                  aria-label={t("a11y.closeGallery")}
                >
                  <X aria-hidden="true" size={20} />
                </button>
              </div>

              {/* Category Filter Tabs */}
              <div role="group" aria-label={t("a11y.photoCategories")} className="px-6 md:px-8 py-4 border-b border-espresso/5 bg-white overflow-x-auto scrollbar-hide flex gap-2">
                {categories.map((cat) => (
                  <button
                    type="button"
                    key={cat.id}
                    aria-pressed={selectedCategory === cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`min-h-11 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                      selectedCategory === cat.id
                        ? "bg-espresso text-white shadow-sm"
                        : "bg-espresso/5 text-espresso/80 hover:bg-espresso/10 hover:text-espresso"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Photos Grid Scrollable Area */}
              <div className="p-6 md:p-8 overflow-y-auto max-h-[calc(90vh-180px)]">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {filteredPhotos.map((photo, i) => (
                    <button
                      type="button"
                      key={photo.src}
                      onClick={() => setLightboxImg(photo)}
                      aria-label={`${t("a11y.openPhoto")}: ${photo.title}`}
                      className="relative block w-full rounded-2xl overflow-hidden aspect-square group cursor-pointer shadow-sm hover:shadow-md bg-espresso/5 border border-espresso/5"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-espresso/60 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity flex flex-col justify-between p-3 text-white text-left">
                        <ZoomIn aria-hidden="true" size={16} className="self-end" />
                        <p className="text-sm font-semibold leading-tight line-clamp-2">
                          {photo.title}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
      </Modal>

      {/* ── Lightbox Zoom Modal ── */}
      <Modal
        open={!!lightboxImg}
        onClose={() => setLightboxImg(null)}
        labelledBy="lightbox-title"
        className="items-center justify-center p-4"
      >
        {lightboxImg && (
          <div className="relative max-w-4xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center">
            <button
              type="button"
              autoFocus
              onClick={() => setLightboxImg(null)}
              aria-label={t("a11y.closePhoto")}
              className="absolute top-2 right-2 z-20 w-11 h-11 rounded-full bg-espresso/60 hover:bg-espresso/80 text-white flex items-center justify-center backdrop-blur-sm"
            >
              <X aria-hidden="true" size={20} />
            </button>
            <div className="relative w-full h-full max-h-[80vh] rounded-2xl overflow-hidden">
              <Image
                src={lightboxImg.src}
                alt={lightboxImg.alt}
                fill
                className="object-contain"
                sizes="90vw"
                quality={90}
              />
            </div>
            <p id="lightbox-title" className="text-white text-sm font-semibold mt-3 text-center">
              {lightboxImg.title}
            </p>
          </div>
        )}
      </Modal>
    </section>
  );
}
