import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "./globals.css";
import { BottomNav, Header } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import PageLoader from "@/components/PageLoader";
import { RegisterSW } from "@/components/RegisterSW";

export const metadata: Metadata = {
  title: { default: "Tour Zambia — plan, stay and explore", template: "%s · Tour Zambia" },
  description: "Find accommodation, plan itineraries, estimate fuel costs and connect with tour and transport providers across Zambia.",
  applicationName: "Tour Zambia",
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  appleWebApp: { capable: true, title: "Tour Zambia", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#1a7f3c", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZM">
      <body className="min-h-screen">
        <Suspense fallback={null}><PageLoader /></Suspense>
        <Header />
        <main>{children}</main>
        <Footer />
        <BottomNav />
        <RegisterSW />
      </body>
    </html>
  );
}
