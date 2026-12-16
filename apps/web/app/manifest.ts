import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lotus Akupunktur, Hidroterapi, Fisioterapi Semarang",
    short_name: "Lotus Semarang",
    description: "Klinik akupunktur, hidroterapi, fisioterapi, dan swim course privat di Semarang Barat.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#D65A8C",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
  };
}
