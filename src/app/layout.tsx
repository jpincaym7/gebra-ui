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
  title: "GebraUI",
  description: "Plataforma avanzada de herramientas matemáticas para cálculo, geometría y álgebra. Interfaz profesional para estudiantes y profesionales.",
  keywords: "matemáticas, cálculo, geometría, álgebra, herramientas matemáticas, educación",
  authors: [{ name: "GebraUI Team" }],
  icons: {
    icon: [
      {
        url: "/images/matematicas.gif",
        sizes: "32x32",
        type: "image/gif",
      },
      {
        url: "/images/logo.png",
        sizes: "16x16",
        type: "image/png",
      }
    ],
    shortcut: "/images/matematicas.gif",
    apple: "/images/logo.png", // iOS no soporta GIFs animados, usar PNG
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
