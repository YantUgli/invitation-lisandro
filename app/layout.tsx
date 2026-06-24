import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes, EB_Garamond } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "The Wedding of Ardi & Putri",
  description:
    "Undangan pernikahan digital Ardi & Putri — Sabtu, 12 Juli 2025.",
  openGraph: {
    title: "The Wedding of Ardi & Putri",
    description: "Kami mengundang Anda untuk merayakan hari bahagia kami.",
    type: "website",
    images: ["/images/cover-og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${greatVibes.variable} ${ebGaramond.variable} h-full`}
    >
      <body className="min-h-full bg-cream">{children}</body>
    </html>
  );
}
