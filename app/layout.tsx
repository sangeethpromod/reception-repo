import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";

const cmu = localFont({
  src: [
    { path: "./fonts/cmu.serif-roman.ttf", weight: "400" },
    { path: "./fonts/cmu-serif-700-roman.woff2", weight: "700" },
  ],
  variable: "--font-cmu",
});

const script = Mrs_Saint_Delafield({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const TITLE = "Sangeeth & Silpa | Wedding Reception";
const DESCRIPTION =
  "Wedding Reception of Sangeeth Promod with Silpa. Anjali Auditorium, Omaloor. February 2, 2027, 11:30 AM to 2:00 PM.";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the deployed URL so WhatsApp gets an absolute og:image.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://reception-invitation.bayos.shop"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    images: [{ url: "/art/og.jpg", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/art/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f9f8f5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cmu.variable} ${script.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
