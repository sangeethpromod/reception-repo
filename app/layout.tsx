import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const script = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Sangeeth & Silpa | Wedding Reception",
  description:
    "You are warmly invited to the wedding reception of Sangeeth Promod and Silpa on February 2, 2027 at Anjali Auditorium, Omaloor.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${script.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
