import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = process.env.VERCEL_URL 
    ? `https://${process.env.VERCEL_URL}` 
    : 'http://localhost:3000';

  const metaImageUrl = `${baseUrl}/meta-image.jpg`;

  return NextResponse.json({
    title: "Officina Artis - 3D Immersive Gallery",
    description: "Explore a unique virtual gallery where art comes to life. Navigate freely through three-dimensional spaces and discover Valentín Vidal's extraordinary digital artworks.",
    url: baseUrl,
    image: metaImageUrl,
    type: "website",
    siteName: "Officina Artis",
    locale: "en_US"
  });
}
