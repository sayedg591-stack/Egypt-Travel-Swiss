import type { Metadata } from "next";
import localFont from "next/font/local";
import QueryProvider from "@/shared/providers/QueryProvider";
import ToastProvider from "@/shared/providers/ToastProvider";
import ScrollToTop from "@/shared/providers/ScrollToTop";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/shared/utils/seo";
import "./globals.css";

const cormorant = localFont({
  src: [
    { path: "../public/fonts/cormorant-400.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/cormorant-500.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/cormorant-600.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/cormorant-700.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const lato = localFont({
  src: [
    { path: "../public/fonts/lato-300.ttf", weight: "300", style: "normal" },
    { path: "../public/fonts/lato-400.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/lato-700.ttf", weight: "700", style: "normal" },
    { path: "../public/fonts/lato-900.ttf", weight: "900", style: "normal" },
  ],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Luxury Egypt Tours & Tailor-Made Holidays`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Discover Egypt with Egypt Travel Swiss. Curated Nile cruises, Red Sea diving, private airport transfers, luxury hotels, and tailor-made cultural tours.",
  keywords: [
    "Egypt Travel Swiss",
    "Egypt tours",
    "Luxury Egypt holidays",
    "Nile cruise",
    "Red Sea diving",
    "Cairo Pyramids tour",
    "Luxor Aswan",
    "Hurghada transfers",
    "Sharm El Sheikh",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Luxury Egypt Tours & Tailor-Made Holidays`,
    description:
      "Discover Egypt with Egypt Travel Swiss. Curated Nile cruises, Red Sea diving, private airport transfers, luxury hotels, and tailor-made cultural tours.",
    images: [{ url: DEFAULT_OG_IMAGE, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Luxury Egypt Tours & Tailor-Made Holidays`,
    description:
      "Discover Egypt with Egypt Travel Swiss. Curated Nile cruises, Red Sea diving, private airport transfers, and tailor-made cultural tours.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${lato.variable}`}>
      <body className="font-sans antialiased min-h-screen text-[#013E51] bg-white">
        <QueryProvider>
          <ScrollToTop />
          {children}
          <ToastProvider />
        </QueryProvider>
      </body>
    </html>
  );
}
