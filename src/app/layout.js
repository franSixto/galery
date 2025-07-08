import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from './components/GoogleAnalytics';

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
  metadataBase: new URL('https://galery-psi.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Officina Artis - 3D Immersive Gallery",
    description: "Explore a unique virtual gallery where art comes to life. Navigate freely through three-dimensional spaces and discover extraordinary digital artworks.",
    url: "https://galery-psi.vercel.app",
    siteName: "Officina Artis",
    images: [
      {
        url: "https://galery-psi.vercel.app/meta-image.jpg",
        width: 1200,
        height: 630,
        alt: "Officina Artis - 3D Virtual Gallery Experience",
        type: "image/jpeg",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Officina Artis - 3D Immersive Gallery",
    description: "Explore a unique virtual gallery where art comes to life. Navigate freely through three-dimensional spaces.",
    images: ["https://galery-psi.vercel.app/meta-image.jpg"],
    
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
  verification: {
    google: "google-site-verification-code-if-needed",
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
      <head>
        {/* Additional meta tags for better social media compatibility */}
        <meta property="og:image:secure_url" content="https://galery-psi.vercel.app/meta-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:image" content="https://galery-psi.vercel.app/meta-image.jpg" />
        <meta name="linkedin:owner" content="" />
        <link rel="canonical" href="https://galery-psi.vercel.app" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
