import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SOVND — Premium Music Distribution",
  description:
    "SOVND is the invite-only distribution platform for artists, labels, and managers who refuse to settle. Premium reach. Real royalties. Zero compromise.",
  keywords: ["music distribution", "record label", "streaming", "royalties", "artists"],
  openGraph: {
    title: "SOVND — Premium Music Distribution",
    description: "Where Music Meets Power.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="bg-sovnd-black text-sovnd-white font-dm antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
