import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tour Zambia",
    short_name: "Tour Zambia",
    description: "Plan, stay and explore — all of Zambia in one place",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1a7f3c",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
