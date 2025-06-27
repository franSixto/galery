'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const artworks = [
    { id: 1, src: '/1.webp', title: 'Nacimiento de un neo espacio' },
    { id: 2, src: '/2.webp', title: 'La hora exacta del destino' },
    { id: 3, src: '/3.webp', title: 'Entre la jungla y el que todo lo ve' },
    { id: 4, src: '/4.webp', title: 'A través de la muerte no puedes estar solo' },
    { id: 5, src: '/5.webp', title: 'No hay fin para esta ilusión' },
    { id: 6, src: '/6.webp', title: 'Dónde comienza la eternidad de la libertad del yo' },
    { id: 7, src: '/7.webp', title: 'Todas mis emociones, un campo de investigación' },
    { id: 8, src: '/8.webp', title: 'La oscuridad teme por su soledad' },
    { id: 9, src: '/9.webp', title: 'Algunos frutos de la soledad' },
    { id: 10, src: '/10.webp', title: 'Desechos espaciales a bordo' },
    { id: 11, src: '/11.webp', title: 'La pesadilla del trastorno' },
    { id: 12, src: '/12.webp', title: 'Sun and Moon (Yin-Yang)' }
];

const ArtworkCard = ({ src, title, onImageClick, index }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div 
            className="cursor-pointer group relative flex flex-col"
            onClick={() => onImageClick(src)}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}            
            whileHover={{ 
                    scale: 1.08, 
                    y: -12,
                    rotateY: 5,
                    rotateX: 5,
                    transition: { duration: 0.4, ease: "easeOut" }
                }}
            whileTap={{ 
                scale: 0.95,
                transition: { duration: 0.1 }
            }}
            initial={{ 
                opacity: 0, 
                y: 60,
                rotateX: 10,
                filter: "blur(4px)"
            }}
            whileInView={{ 
                opacity: 1, 
                y: 0,
                rotateX: 0,
                filter: "blur(0px)",
                transition: { 
                    delay: index * 0.1,
                    duration: 0.8,
                    ease: "easeOut"
                }
            }}
            viewport={{ once: true, amount: 0.3 }}
            style={{ transformStyle: "preserve-3d" }}
        >
            {/* Contenedor de la imagen - completamente redondeada */}
            <motion.div
                className="relative w-full h-75 overflow-hidden rounded-xl shadow-lg mb-4"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                {/* Capa de blur para el fondo */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10 z-10"
                    animate={{ 
                        opacity: isHovered ? 1 : 0,
                        backdropFilter: isHovered ? "blur(8px)" : "blur(0px)"
                    }}
                    transition={{ duration: 0.3 }}
                />
                
                {/* Texto "OPEN IN LIGHTBOX" sin blur */}
                <motion.div
                    className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
                    animate={{ 
                        opacity: isHovered ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                >
                    <motion.span 
                        className="text-white font-semibold text-lg tracking-wide"
                        style={{
                            textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                            fontFamily: "'Pixelify Sans', sans-serif"
                        }}
                        animate={{ 
                            opacity: isHovered ? 1 : 0, 
                            y: isHovered ? 0 : 10 
                        }}
                        transition={{ delay: isHovered ? 0.1 : 0, duration: 0.2 }}
                    >
                        OPEN IN LIGHTBOX
                    </motion.span>
                </motion.div>
                
                <Image 
                    src={src} 
                    alt={title} 
                    width={500} 
                    height={500} 
                    className="w-full h-full object-cover object-center transition-all duration-500 group-hover:brightness-110" 
                />
            </motion.div>
            
            {/* Título de la obra - separado completamente */}
            <motion.div 
                className="px-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                    delay: index * 0.1 + 0.3,
                    duration: 0.6,
                    ease: "easeOut"
                }}
            >
                <h3 
                    className="text-gray-300 text-sm font-medium text-center leading-relaxed"
                    style={{ 
                        fontFamily: "'Pixelify Sans', sans-serif",
                        textShadow: '0 1px 3px rgba(0,0,0,0.8)'
                    }}
                >
                    {title}
                </h3>
            </motion.div>
        </motion.div>
    );
};

export default function ArtGallery() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [backgroundImages] = useState([
        '/1.webp', '/2.webp', '/3.webp', '/4.webp', '/5.webp', 
        '/6.webp', '/7.webp', '/8.webp', '/9.webp', '/10.webp', '/11.webp'
    ]);

    const openLightbox = (src) => setSelectedImage(src);
    const closeLightbox = () => setSelectedImage(null);

    const cardVariants = {
        hidden: { 
            opacity: 0, 
            y: 80,
            scale: 0.8,
            filter: "blur(8px)"
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            transition: {
                duration: 0.8,
                ease: "easeOut",
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const headerVariants = {
        hidden: { 
            opacity: 0, 
            y: 50,
            scale: 0.9
        },
        visible: { 
            opacity: 1, 
            y: 0,
            scale: 1,
            transition: { 
                duration: 1,
                ease: "easeOut"
            }
        }
    };

    return (
        <motion.section 
            className="py-32 relative overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
        >
            {/* Fondo de imágenes de la galería */}
            <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 opacity-5">
                {backgroundImages.map((img, index) => (
                    <motion.div
                        key={index}
                        className="bg-cover bg-center"
                        style={{ backgroundImage: `url('${img}')` }}
                        initial={{ opacity: 0, scale: 1.1 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ 
                            duration: 1.5, 
                            delay: index * 0.1,
                            ease: "easeOut" 
                        }}
                    />
                ))}
            </div>
            <div className="absolute inset-0 bg-black/80" />
            
            {/* Efecto sutil de partículas */}
            <motion.div
                className="absolute inset-0 opacity-5"
                animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                }}
                transition={{
                    duration: 20,
                    ease: "linear",
                    repeat: Infinity,
                    repeatType: "reverse"
                }}
                style={{
                    backgroundImage: "radial-gradient(circle, rgba(255, 255, 255, 0.3) 1px, transparent 1px)",
                    backgroundSize: "50px 50px"
                }}
            />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div 
                    className="text-center mb-20"
                    variants={headerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.8 }}
                >
                    <motion.h2 
                        className="text-5xl font-bold text-white mb-6" 
                        style={{ fontFamily: "'Pixelify Sans', sans-serif" }}
                        whileHover={{ 
                            scale: 1.05,
                            textShadow: "0 0 30px rgba(255,255,255,0.8), 0 0 60px rgba(255,255,255,0.4)",
                            filter: "drop-shadow(0 0 20px rgba(255,255,255,0.2))",
                            transition: { duration: 0.3 }
                        }}
                    >
                        The Artworks
                    </motion.h2>
                    <motion.p 
                        className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        Here you’ll find the pieces used in the making of the gallery. Original artworks by Valentín that inspired and shaped the space.
                    </motion.p>
                </motion.div>
                
                <motion.div 
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {artworks.map((artwork, i) => (
                        <ArtworkCard 
                            key={artwork.id}
                            src={artwork.src} 
                            title={artwork.title}
                            onImageClick={openLightbox}
                            index={i}
                        />
                    ))}
                </motion.div>
            </div>

            {selectedImage && (
                <motion.div 
                    className="fixed inset-0 bg-black bg-opacity-95 flex justify-center items-center z-50 backdrop-blur-sm"
                    onClick={closeLightbox}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                >
                    <motion.div 
                        className="relative max-w-4xl max-h-full"
                        onClick={(e) => e.stopPropagation()}
                        initial={{ 
                            scale: 0.5, 
                            opacity: 0,
                            rotateY: -15,
                            filter: "blur(10px)"
                        }}
                        animate={{ 
                            scale: 1, 
                            opacity: 1,
                            rotateY: 0,
                            filter: "blur(0px)"
                        }}
                        exit={{ 
                            scale: 0.8, 
                            opacity: 0,
                            filter: "blur(5px)"
                        }}
                        transition={{ 
                            type: 'spring', 
                            stiffness: 300, 
                            damping: 30,
                            duration: 0.6,
                            ease: "easeOut"
                        }}
                        style={{ transformStyle: "preserve-3d" }}
                    >
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Image 
                                src={selectedImage} 
                                alt="Artwork" 
                                width={1200} 
                                height={800} 
                                className="object-contain max-h-[90vh] w-auto rounded-lg shadow-2xl" 
                            />
                        </motion.div>
                        <motion.button 
                            onClick={closeLightbox}
                            className="absolute -top-4 -right-4 rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold transition-colors shadow-lg text-white"
                            style={{
                                background: 'linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))',
                                backdropFilter: 'blur(20px)',
                                border: '1px solid rgba(255,255,255,0.3)'
                            }}
                            aria-label="Close image"
                            whileHover={{ 
                                scale: 1.15, 
                                rotate: 90,
                                backdropFilter: 'blur(30px)',
                                borderColor: 'rgba(255,255,255,0.5)',
                                boxShadow: '0 0 20px rgba(255,255,255,0.2)'
                            }}
                            whileTap={{ scale: 0.9 }}
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ 
                                scale: 1, 
                                rotate: 0,
                                transition: { delay: 0.2, duration: 0.3 }
                            }}
                            transition={{ duration: 0.2 }}
                        >
                            &times;
                        </motion.button>
                    </motion.div>
                </motion.div>
            )}
        </motion.section>
    );
}
