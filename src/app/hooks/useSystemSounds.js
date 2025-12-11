import { useRef, useCallback, useEffect } from 'react';
import useDesktopStore from '../store/useDesktopStore';

// Simple audio context for generating system sounds
const createBeep = (frequency, duration, type = 'sine') => {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = frequency;
  oscillator.type = type;
  
  gainNode.gain.setValueAtTime(0, audioContext.currentTime);
  gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
};

const useSystemSounds = () => {
  const soundsEnabled = useDesktopStore((state) => state.soundsEnabled);
  const audioContextRef = useRef(null);
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
  }, []);
  
  const playBootSound = useCallback(() => {
    if (!soundsEnabled) return;
    
    try {
      // Windows startup sound simulation (ascending tones)
      setTimeout(() => createBeep(523.25, 0.15), 0);    // C5
      setTimeout(() => createBeep(659.25, 0.15), 100);  // E5
      setTimeout(() => createBeep(783.99, 0.15), 200);  // G5
      setTimeout(() => createBeep(1046.50, 0.3), 300);  // C6
    } catch (error) {
      console.warn('Could not play boot sound:', error);
    }
  }, [soundsEnabled]);
  
  const playWindowOpen = useCallback(() => {
    if (!soundsEnabled) return;
    
    try {
      createBeep(800, 0.08);
      setTimeout(() => createBeep(1000, 0.08), 50);
    } catch (error) {
      console.warn('Could not play window open sound:', error);
    }
  }, [soundsEnabled]);
  
  const playWindowClose = useCallback(() => {
    if (!soundsEnabled) return;
    
    try {
      createBeep(1000, 0.08);
      setTimeout(() => createBeep(800, 0.08), 50);
    } catch (error) {
      console.warn('Could not play window close sound:', error);
    }
  }, [soundsEnabled]);
  
  const playWindowMinimize = useCallback(() => {
    if (!soundsEnabled) return;
    
    try {
      createBeep(900, 0.06);
      setTimeout(() => createBeep(700, 0.06), 40);
      setTimeout(() => createBeep(500, 0.08), 80);
    } catch (error) {
      console.warn('Could not play minimize sound:', error);
    }
  }, [soundsEnabled]);
  
  const playContextMenu = useCallback(() => {
    if (!soundsEnabled) return;
    
    try {
      createBeep(600, 0.04);
    } catch (error) {
      console.warn('Could not play context menu sound:', error);
    }
  }, [soundsEnabled]);
  
  const playClick = useCallback(() => {
    if (!soundsEnabled) return;
    
    try {
      createBeep(400, 0.03);
    } catch (error) {
      console.warn('Could not play click sound:', error);
    }
  }, [soundsEnabled]);
  
  return {
    playBootSound,
    playWindowOpen,
    playWindowClose,
    playWindowMinimize,
    playContextMenu,
    playClick,
  };
};

export default useSystemSounds;
