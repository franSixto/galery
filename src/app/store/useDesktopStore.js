import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useDesktopStore = create(
  persist(
    (set, get) => ({
      // Boot sequence
      showBoot: true,
      hasBooted: false,
      assetsLoaded: false,
      
      // System sounds
      soundsEnabled: true,
      
      // Theme
      theme: 'aero-blue', // 'aero-blue', 'graphite', 'midnight'
      
      // Gadgets
      showGadgets: false,
      gadgetsAnimating: false,
      
      // Windows management
      windows: [],
      nextWindowId: 1,
      
      // Actions
      setShowBoot: (show) => set({ showBoot: show }),
      setHasBooted: (booted) => set({ hasBooted: booted }),
      setAssetsLoaded: (loaded) => set({ assetsLoaded: loaded }),
      
      toggleSounds: () => set((state) => ({ soundsEnabled: !state.soundsEnabled })),
      setSoundsEnabled: (enabled) => set({ soundsEnabled: enabled }),
      
      setTheme: (theme) => {
        set({ theme });
        // Update CSS variables
        const root = document.documentElement;
        if (theme === 'aero-blue') {
          root.style.setProperty('--win7-primary', '#1e5799');
          root.style.setProperty('--win7-primary-light', '#3a7bc8');
          root.style.setProperty('--win7-primary-dark', '#124d77');
          root.style.setProperty('--win7-glass-bg', 'rgba(30, 87, 153, 0.7)');
          root.style.setProperty('--win7-glass-border', 'rgba(255, 255, 255, 0.4)');
        } else if (theme === 'graphite') {
          root.style.setProperty('--win7-primary', '#3f4447');
          root.style.setProperty('--win7-primary-light', '#5f6469');
          root.style.setProperty('--win7-primary-dark', '#2a2d2f');
          root.style.setProperty('--win7-glass-bg', 'rgba(63, 68, 71, 0.7)');
          root.style.setProperty('--win7-glass-border', 'rgba(255, 255, 255, 0.3)');
        } else if (theme === 'midnight') {
          root.style.setProperty('--win7-primary', '#1a1a2e');
          root.style.setProperty('--win7-primary-light', '#2d2d44');
          root.style.setProperty('--win7-primary-dark', '#0f0f1a');
          root.style.setProperty('--win7-glass-bg', 'rgba(26, 26, 46, 0.8)');
          root.style.setProperty('--win7-glass-border', 'rgba(138, 108, 245, 0.4)');
        }
      },
      
      toggleGadgets: () => {
        const currentShow = get().showGadgets;
        set({ showGadgets: !currentShow, gadgetsAnimating: true });
        setTimeout(() => set({ gadgetsAnimating: false }), 500);
      },
      
      openWindow: (windowData) => {
        const id = get().nextWindowId;
        set((state) => ({
          windows: [...state.windows, { ...windowData, id, minimized: false, maximized: false }],
          nextWindowId: state.nextWindowId + 1,
        }));
        return id;
      },
      
      closeWindow: (id) => set((state) => ({
        windows: state.windows.filter((w) => w.id !== id),
      })),
      
      minimizeWindow: (id) => set((state) => ({
        windows: state.windows.map((w) =>
          w.id === id ? { ...w, minimized: true } : w
        ),
      })),
      
      restoreWindow: (id) => set((state) => ({
        windows: state.windows.map((w) =>
          w.id === id ? { ...w, minimized: false, maximized: false } : w
        ),
      })),
      
      maximizeWindow: (id) => set((state) => ({
        windows: state.windows.map((w) =>
          w.id === id ? { ...w, maximized: !w.maximized } : w
        ),
      })),
      
      bringToFront: (id) => set((state) => {
        const window = state.windows.find((w) => w.id === id);
        if (!window) return state;
        return {
          windows: [
            ...state.windows.filter((w) => w.id !== id),
            window,
          ],
        };
      }),
    }),
    {
      name: 'win7-desktop-storage',
      partialize: (state) => ({
        showBoot: state.showBoot,
        soundsEnabled: state.soundsEnabled,
        theme: state.theme,
        showGadgets: state.showGadgets,
        hasBooted: state.hasBooted,
      }),
    }
  )
);

export default useDesktopStore;
