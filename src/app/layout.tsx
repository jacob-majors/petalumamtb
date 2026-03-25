import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/nav";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Petaluma Composite MTB Team",
    template: "%s | Petaluma Composite MTB",
  },
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
  description:
    "Youth mountain bike team for students grades 6–12 in Petaluma, CA. Building strong body, mind, character and community through inclusive interscholastic cycling.",
  keywords: ["mountain bike", "Petaluma", "youth", "NICA", "NorCal", "MTB", "cycling"],
  openGraph: {
    title: "Petaluma Composite MTB Team",
    description: "Youth mountain biking for grades 6–12 in Petaluma, CA.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
