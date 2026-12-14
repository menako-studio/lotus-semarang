import type { Metadata } from "next";
import { LayananHub } from "@/components/LayananHub";
import { SITE_URL, breadcrumbJsonLd, clinicRef, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Layanan Akupunktur, Hidroterapi, Fisioterapi & Swim Course Semarang",
  description:
    "Semua layanan Lotus di Semarang Barat: akupunktur medis, hidroterapi privat, fisioterapi, dan kursus renang privat. Pilih layanan yang sesuai kebutuhanmu.",
  path: "/layanan",
  imageAlt: "Layanan Lotus Semarang",
});

export default function LayananPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbJsonLd([
        { name: "Beranda", path: "/" },
        { name: "Layanan", path: "/layanan" },
      ]),
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/layanan#page`,
        name: "Layanan Lotus Semarang",
        url: `${SITE_URL}/layanan`,
        about: clinicRef,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [
            { "@type": "ListItem", position: 1, url: `${SITE_URL}/layanan/akupunktur`, name: "Akupunktur" },
            { "@type": "ListItem", position: 2, url: `${SITE_URL}/layanan/hidroterapi`, name: "Hidroterapi" },
            { "@type": "ListItem", position: 3, url: `${SITE_URL}/layanan/fisioterapi`, name: "Fisioterapi" },
            { "@type": "ListItem", position: 4, url: `${SITE_URL}/layanan/swim-course`, name: "Swim Course" },
          ],
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LayananHub />
    </>
  );
}
