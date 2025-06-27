# Testing Mobile Controls - 3D Gallery

## How to Test Mobile Controls

### Option 1: Real Mobile Device
1. Open the development server: `npm run dev`
2. Connect your mobile device to the same WiFi network
3. Visit: `http://[your-computer-ip]:3001` (replace with your actual IP)
4. The mobile controls should automatically appear

### Option 2: Chrome DevTools Mobile Simulation
1. Open the gallery in Chrome
2. Press F12 to open DevTools
3. Click the mobile device icon (📱) in the toolbar
4. Select a mobile device (iPhone, Android, etc.)
5. Refresh the page
6. Mobile controls should appear automatically

### Option 3: Browser Mobile Mode
1. Resize your browser window to mobile size (< 768px width)
2. Use browser's mobile simulation mode
3. Refresh the page

## What to Test

### ✅ Basic Functionality
- [ ] Mobile controls appear automatically on mobile devices
- [ ] Left joystick controls movement (forward/backward/left/right)
- [ ] Right touch area controls camera rotation
- [ ] Sprint button toggles movement speed
- [ ] Reset button centers camera orientation

### ✅ Visual Elements
- [ ] All UI elements are properly sized for touch
- [ ] Animations are smooth and responsive
- [ ] Visual feedback when touching controls
- [ ] Instructions are clearly visible
- [ ] Landscape orientation recommendation appears in portrait mode

### ✅ Performance
- [ ] 60fps animations
- [ ] No lag when moving joystick
- [ ] Smooth camera rotation
- [ ] No conflicts between touch areas

### ✅ User Experience
- [ ] Intuitive control placement
- [ ] Comfortable finger positions
- [ ] Clear visual feedback
- [ ] Fullscreen button works correctly

## Troubleshooting

### Controls Not Appearing
- Check if device is properly detected as mobile
- Verify screen size is below mobile breakpoint
- Check browser console for errors

### Poor Performance
- Try closing other browser tabs
- Ensure device has sufficient memory
- Test on different mobile devices

### Touch Not Working
- Verify touch events are properly bound
- Check for JavaScript errors
- Test on different browsers (Safari, Chrome, Firefox)

## Browser Specific Notes

### iOS Safari
- Requires user interaction before fullscreen
- May need specific touch event handling
- Check viewport meta tag settings

### Android Chrome
- Generally best performance
- Full touch API support
- Good fullscreen support

### Other Browsers
- Test Samsung Internet
- Test Firefox Mobile
- Check Opera Mobile compatibility

## Development Tips

### Testing Locally
```bash
# Start development server
npm run dev

# Find your local IP address (macOS/Linux)
ifconfig | grep "inet " | grep -v 127.0.0.1

# Find your local IP address (Windows)
ipconfig | findstr "IPv4"
```

### Mobile Debug Console
Use Eruda for mobile debugging:
```javascript
// Add to your page for mobile debugging
import eruda from 'eruda';
if (process.env.NODE_ENV === 'development') {
  eruda.init();
}
```

## Expected Behavior

### On Mobile Entry
1. Page loads with mobile-specific intro screen
2. Instructions show touch controls instead of keyboard
3. "Enter Gallery" button works normally
4. Mobile controls overlay appears in 3D scene

### During Navigation
1. Left joystick provides smooth movement
2. Right touch area rotates camera smoothly
3. Visual feedback on all touch interactions
4. Orientation recommendation in portrait mode

### Performance Targets
- 60fps animation rate
- < 16ms touch response time
- Smooth transitions between UI states
- No frame drops during navigation
