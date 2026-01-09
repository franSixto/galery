# Windows 7 Desktop Experience

A nostalgic Windows 7 desktop simulator built with modern web technologies as part of the portfolio.

## Features

### 🚀 Boot Sequence
- Animated startup screen with logo and progress dots
- Skip option once assets are cached
- Preference stored in localStorage via Zustand

### 🔊 System Sounds
- Boot/startup sound
- Window open/close sounds
- Window minimize sound
- Context menu sound
- Click feedback
- Mute/unmute toggle in system tray

### 📊 Gadgets Sidebar
- **Clock**: Live digital clock with seconds
- **Calendar**: Current date with day of week
- **Mini Media Player**: Playback controls (demo)
- **Quote of the Day**: Rotating inspirational quotes
- Animates in/out from right edge
- Show/hide via Start menu or context menu

### 🎨 Theme Customizer
- **Aero Blue**: Classic Windows 7 theme
- **Graphite**: Professional dark theme
- **Midnight**: Deep purple night theme
- Themes update CSS variables dynamically
- Preference persisted across sessions

### 🪟 Window Management
- Draggable windows
- Minimize/maximize/close buttons
- Taskbar integration
- Multiple windows support
- Bring to front on click

### ✨ UX Polish
- Smooth glass blur effects
- Hover states on all interactive elements
- Mobile-responsive (single-column icon layout)
- Touch-friendly sizing (44x44px minimum)
- `prefers-reduced-motion` support
- Lazy-loaded windows

### 🥚 Easter Eggs
- Hidden clickable area in bottom-right corner
- Gadgets panel discovery message
- Nostalgic design elements

## Tech Stack

- **Next.js 15**: App Router, dynamic routes
- **React 19**: Client components, hooks
- **Framer Motion**: Animations and transitions
- **Zustand**: State management with persistence
- **React Icons**: Icon library
- **CSS Variables**: Dynamic theming
- **Web Audio API**: System sound generation

## File Structure

```
src/app/
├── store/
│   └── useDesktopStore.js       # Zustand store for desktop state
├── hooks/
│   └── useSystemSounds.js       # System sound generation hook
└── win7/
    ├── page.js                  # Main Windows 7 page
    ├── layout.js                # Metadata and SEO
    └── components/
        ├── BootSequence.js      # Boot animation
        ├── Desktop.js           # Desktop with icons
        ├── Taskbar.js           # Bottom taskbar
        ├── GadgetsSidebar.js    # Right sidebar gadgets
        ├── ThemeCustomizer.js   # Theme selection modal
        └── Window.js            # Draggable window component
```

## State Management

The desktop state is managed by Zustand with localStorage persistence:

```javascript
{
  showBoot: boolean,           // Show boot sequence
  hasBooted: boolean,          // Has booted before
  assetsLoaded: boolean,       // Assets cached
  soundsEnabled: boolean,      // Sound on/off
  theme: string,              // 'aero-blue' | 'graphite' | 'midnight'
  showGadgets: boolean,        // Gadgets visible
  windows: Array              // Open windows
}
```

## Usage

Navigate to `/win7` to experience the Windows 7 desktop. First-time visitors will see the boot sequence, which can be skipped. Preferences are saved locally and persist across visits.

### Desktop Icons
- **About Me**: Information window
- **Projects**: Project showcase
- **3D Gallery**: Link to main gallery
- **Social Links**: LinkedIn, GitHub, Twitter

### Keyboard Shortcuts
- Context menu: Right-click on desktop
- Window close: Click X button
- Window minimize: Click - button
- Window maximize: Click □ button

## Mobile Support

- Single-column icon layout on mobile
- Touch-friendly minimum sizes (44x44px)
- Reduced blur for performance
- Simplified animations

## Accessibility

- `prefers-reduced-motion` support
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- High contrast hover states

## Performance

- Lazy-loaded components
- CSS transforms for GPU acceleration
- Optimized animations
- Minimal JavaScript bundle
- Progressive enhancement

## SEO

Complete metadata for `/win7` route:
- Title, description, keywords
- Open Graph tags
- Twitter Card tags
- Canonical URL

## Browser Support

- Modern browsers with ES6+ support
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome Mobile)
- Requires JavaScript enabled

## Future Enhancements

- Additional gadgets (weather, notes, RSS)
- More themes
- Saveable window positions
- File system simulation
- Start menu applications
- Screenshot functionality
- Keyboard shortcuts
