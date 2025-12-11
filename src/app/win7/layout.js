export const metadata = {
  title: 'Windows 7 Desktop - Interactive Portfolio Experience',
  description: 'A nostalgic Windows 7 desktop simulator with modern web technologies. Features boot sequence, system sounds, gadgets sidebar, theme customization, and smooth animations.',
  keywords: ['windows 7', 'portfolio', 'interactive', 'desktop simulator', 'web development', 'react', 'next.js'],
  openGraph: {
    title: 'Windows 7 Desktop Portfolio',
    description: 'Experience a nostalgic Windows 7 desktop with modern tech',
    type: 'website',
    images: [
      {
        url: '/meta-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Windows 7 Desktop Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Windows 7 Desktop Portfolio',
    description: 'Experience a nostalgic Windows 7 desktop with modern tech',
    images: ['/meta-image.jpg'],
  },
};

export default function Win7Layout({ children }) {
  return children;
}
