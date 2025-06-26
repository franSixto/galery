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

export const metadata = {
  title: "Galería 3D - Experiencia Inmersiva",
  description: "Explora una galería virtual única donde el arte cobra vida. Navegación libre en espacios tridimensionales.",
  keywords: "galería, 3D, arte virtual, experiencia inmersiva, WebGL, Three.js",
  author: "Galería Virtual",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
