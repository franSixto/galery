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
  title: "Officina Artis - 3D Immersive Gallery",
  description: "Explore a unique virtual gallery where art comes to life. Navigate freely through three-dimensional spaces and discover Valentín Vidal's extraordinary digital artworks.",
  keywords: "3D gallery, virtual art, immersive experience, WebGL, Three.js, digital art, interactive gallery, Valentin Vidal, virtual reality",
  author: "Francisco Sixto & Valentín Vidal Herrera",
  openGraph: {
    title: "Officina Artis - 3D Immersive Gallery",
    description: "Explore a unique virtual gallery where art comes to life. Navigate freely through three-dimensional spaces and discover extraordinary digital artworks.",
    url: "https://officina-artis.com",
    siteName: "Officina Artis",
    images: [
      {
        url: "/meta-image.jpg",
        width: 1200,
        height: 630,
        alt: "Officina Artis - 3D Virtual Gallery Experience",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Officina Artis - 3D Immersive Gallery",
    description: "Explore a unique virtual gallery where art comes to life. Navigate freely through three-dimensional spaces.",
    images: ["/meta-image.jpg"],
    creator: "@vidalherrerav",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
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
