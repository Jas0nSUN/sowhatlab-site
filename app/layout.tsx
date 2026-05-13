import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://sowhatlab.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "soWHAT LAB — Human-AI Augmentation and Training",
  description:
    "soWHAT LAB is a student AI productivity lab helping students learn course knowledge with AI and turn learning into research, competition, global application, and AI project outcomes.",
  applicationName: "soWHAT LAB",
  authors: [{ name: "soWHAT LAB" }],
  creator: "soWHAT LAB",
  publisher: "soWHAT LAB",
  alternates: {
    canonical: siteUrl
  },
  openGraph: {
    title: "soWHAT LAB — Human-AI Augmentation and Training",
    description:
      "A student AI productivity lab helping students learn smarter with AI and build more from what they learn.",
    url: siteUrl,
    siteName: "soWHAT LAB",
    images: [{ url: "/og-image.png", width: 1098, height: 336, alt: "soWHAT LAB logo" }],
    locale: "zh_CN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "soWHAT LAB — Human-AI Augmentation and Training",
    description:
      "Learn smarter with AI. Build more from what you learn.",
    images: ["/og-image.png"]
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png"
  },
  manifest: "/manifest.webmanifest"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFC83D"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
