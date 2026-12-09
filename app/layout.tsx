import type { Metadata, Viewport } from "next";
import { EB_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";

const garamond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const vibes = Great_Vibes({
  variable: "--font-great-vibes",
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
  themeColor: "#FAF7EF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${garamond.variable} ${vibes.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
