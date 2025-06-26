"use client";

import React, { useEffect } from 'react';
import { useGLTF, useTexture } from '@react-three/drei';
import { useThree } from '@react-three/fiber';

// Componente que pre-carga todos los recursos necesarios
export default function ResourcePreloader({ onProgress }) {
  const { gl } = useThree();

  // Pre-cargar todos los modelos 3D en paralelo
  const models = [
    '/cave.glb',
    '/goat.glb',
    '/arch.glb',
    '/board.glb',
    '/curtain.glb',
    '/cyberpunk-platform.glb',
    '/fluorescent-light.glb',
    '/plant-2.glb',
    '/plant-3.glb',
    '/plant-4.glb',
    '/plant-5.glb',
    '/roof-side.glb',
    '/vines.glb'
  ];

  const textures = [
    '/Wood_Floor_009_ambientOcclusion.webp',
    '/Wood_Floor_009_basecolor.webp',
    '/Wood_Floor_009_height.webp',
    '/Wood_Floor_009_normal.webp',
    '/Wood_Floor_009_roughness.webp',
    '/White_Marble_006_ambientOcclusion.png',
    '/White_Marble_006_basecolor.png',
    '/White_Marble_006_height.png',
    '/White_Marble_006_normal.png',
    '/White_Marble_006_roughness.png',
    '/Concrete_019_AmbientOcclusion.jpg',
    '/Concrete_019_BaseColor.jpg',
    '/Concrete_019_Height.png',
    '/Concrete_019_Normal.jpg',
    '/Concrete_019_Roughness.jpg',
    '/sky-stars.webp',
    '/black-hole.webp',
    '/floor.png',
    '/1.webp',
    '/2.webp',
    '/3.webp',
    '/4.webp',
    '/5.webp',
    '/6.webp',
    '/7.webp',
    '/8.webp',
    '/9.webp',
    '/vidal.jpg',
    '/F-150x150.webp'
  ];

  // Cargar modelos
  models.forEach(url => {
    try {
      useGLTF(url);
    } catch (error) {
      console.warn(`No se pudo cargar el modelo: ${url}`, error);
    }
  });

  // Cargar texturas
  try {
    useTexture(textures);
  } catch (error) {
    console.warn('Error cargando texturas:', error);
  }

  useEffect(() => {
    // Forzar la compilación de shaders
    if (gl) {
      gl.compile();
    }
  }, [gl]);

  // Este componente no renderiza nada visible
  return null;
}
