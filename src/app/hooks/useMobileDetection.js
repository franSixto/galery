"use client";

import { useState, useEffect } from 'react';

export const useDeviceOrientation = () => {
    const [orientation, setOrientation] = useState('portrait');
    const [isLandscape, setIsLandscape] = useState(false);

    useEffect(() => {
        const handleOrientationChange = () => {
            const angle = window.screen?.orientation?.angle || window.orientation || 0;
            const isLandscapeOrientation = Math.abs(angle) === 90;
            
            setIsLandscape(isLandscapeOrientation);
            setOrientation(isLandscapeOrientation ? 'landscape' : 'portrait');
        };

        // Verificar orientación inicial
        handleOrientationChange();

        // Escuchar cambios de orientación
        window.addEventListener('orientationchange', handleOrientationChange);
        window.addEventListener('resize', handleOrientationChange);

        return () => {
            window.removeEventListener('orientationchange', handleOrientationChange);
            window.removeEventListener('resize', handleOrientationChange);
        };
    }, []);

    return { orientation, isLandscape };
};

export const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            if (typeof window === 'undefined') return false;
            return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        };

        setIsMobile(checkMobile());
    }, []);

    return isMobile;
};
