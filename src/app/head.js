export default function Head() {
  const baseUrl = process.env.NODE_ENV === 'production' 
    ? 'https://officina-artis.vercel.app' 
    : 'http://localhost:3000';

  return (
    <>
      <title>Officina Artis - 3D Immersive Gallery</title>
      <meta content="width=device-width, initial-scale=1" name="viewport" />
      <meta name="description" content="Explore a unique virtual gallery where art comes to life. Navigate freely through three-dimensional spaces and discover Valentín Vidal's extraordinary digital artworks." />
      <link rel="icon" href="/favicon.ico" />
      
      {/* Open Graph */}
      <meta property="og:title" content="Officina Artis - 3D Immersive Gallery" />
      <meta property="og:description" content="Explore a unique virtual gallery where art comes to life. Navigate freely through three-dimensional spaces and discover extraordinary digital artworks." />
      <meta property="og:url" content={baseUrl} />
      <meta property="og:site_name" content="Officina Artis" />
      <meta property="og:image" content={`${baseUrl}/meta-image.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:alt" content="Officina Artis - 3D Virtual Gallery Experience" />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_US" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Officina Artis - 3D Immersive Gallery" />
      <meta name="twitter:description" content="Explore a unique virtual gallery where art comes to life. Navigate freely through three-dimensional spaces." />
      <meta name="twitter:image" content={`${baseUrl}/meta-image.jpg`} />
      
      {/* LinkedIn specific */}
      <meta property="article:author" content="Francisco Sixto & Valentín Vidal Herrera" />
      <meta property="article:publisher" content="Officina Artis" />
      
      {/* Additional SEO */}
      <meta name="keywords" content="3D gallery, virtual art, immersive experience, WebGL, Three.js, digital art, interactive gallery, Valentin Vidal, virtual reality" />
      <meta name="author" content="Francisco Sixto & Valentín Vidal Herrera" />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={baseUrl} />
    </>
  );
}
