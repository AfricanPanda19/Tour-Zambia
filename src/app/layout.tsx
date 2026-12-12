import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BottomNav, Header } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import PageLoader from "@/components/PageLoader";
import { RegisterSW } from "@/components/RegisterSW";

export const metadata: Metadata = {
  title: { default: "Tour Zambia — plan, stay and explore", template: "%s · Tour Zambia" },
  description: "Find accommodation, plan itineraries, estimate fuel costs and connect with tour and transport providers across Zambia.",
  applicationName: "Tour Zambia",
  icons: {
    icon: [{ url: "/favicon-48.png", sizes: "48x48", type: "image/png" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  appleWebApp: { capable: true, title: "Tour Zambia", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#1a7f3c", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZM">
      <body className="min-h-screen">
        <noscript><style>{".tz-initial{display:none!important}"}</style></noscript>
        <PageLoader />
        <Header />
        <main>{children}</main>
        <Footer />
        <BottomNav />
        <RegisterSW />
      </body>
    </html>
  );
}
