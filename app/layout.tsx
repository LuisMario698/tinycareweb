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
  title: "TinyCare – Acompañando a tu bebé, en cada latido",
  description:
    "TinyCare es la app inteligente de monitoreo de salud para bebés. Controla en tiempo real el ritmo cardíaco, oxigenación, temperatura y sueño de tu bebé desde tu móvil o computadora.",
  keywords: ["bebé", "salud infantil", "monitoreo", "wearable", "app móvil", "TinyCare"],
  openGraph: {
    title: "TinyCare – Monitoreo Inteligente para tu Bebé",
    description: "La ropa inteligente que cuida a tu bebé 24/7",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
