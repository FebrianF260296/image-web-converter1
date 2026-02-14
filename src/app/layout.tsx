import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sekolah Kristen Samaria | Tomang, Jakarta",
  description:
    "Sekolah Kristen Samaria - Terwujudnya generasi pemimpin yang mampu mengimplementasikan kasih kepada sesama ciptaan Tuhan. Berdiri sejak 1971 di Tomang, Jakarta.",
  keywords: [
    "Sekolah Kristen Samaria",
    "TK Samaria",
    "SD Samaria",
    "Sekolah Kristen Jakarta",
    "Sekolah Tomang",
    "Pendidikan Kristen",
  ],
  openGraph: {
    title: "Sekolah Kristen Samaria | Tomang, Jakarta",
    description:
      "Terwujudnya generasi pemimpin yang mampu mengimplementasikan kasih kepada sesama ciptaan Tuhan. Berdiri sejak 1971.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
