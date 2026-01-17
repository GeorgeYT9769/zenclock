# ZenClock AMOLED

A minimalist, high-contrast clock application specifically engineered for AMOLED and OLED displays. By utilizing true black (#000000) backgrounds, ZenClock minimizes power consumption on supported screens while providing a sophisticated, distraction-free timekeeping experience.

## ✨ Features

- **True Black Background**: Optimized for battery saving on AMOLED/OLED screens.
- **Dynamic Typography**: Swipe left or right (or use arrow keys) to cycle through a curated collection of modern, classic, and futuristic fonts.
- **Custom Font Support**: Easily add your own `.ttf` files to personalize the experience.
- **Adaptive Interface**: Supports both landscape and portrait orientations, making it perfect for phones, tablets, or as a desk clock on a monitor.
- **Intelligent UI**: Controls and status labels fade away automatically after 3 seconds of inactivity for a completely clean display.
- **Fullscreen Mode**: Toggle fullscreen for a dedicated clock experience.
- **Zero AI**: A lightweight, deterministic application with no external AI dependencies.

## 🛠️ How to Add Custom Fonts

ZenClock is designed to be easily extendable with your own typography:

1. Create a folder named `fonts` in the project root.
2. Place your `.ttf` font files inside that folder (e.g., `Digital-Display.ttf`).
3. Open `constants.ts`.
4. Add the filename to the `USER_FONTS_FILENAMES` array:
   ```typescript
   export const USER_FONTS_FILENAMES: string[] = [
     'Digital-Display.ttf',
   ];
   ```
5. The app will automatically register the font, generate a clean display name, and add it to your swipe rotation.

## ⌨️ Controls

- **Swipe Left/Right**: Change current font.
- **Arrow Keys (Left/Right)**: Change current font.
- **Touch/Mouse Move**: Reveal UI controls and font information.
- **Fullscreen Icon (Top Right)**: Toggle browser fullscreen mode.

## 🚀 Tech Stack

- **React 19**: Modern component architecture.
- **Tailwind CSS**: Utility-first styling for high performance and responsiveness.
- **Google Fonts API**: Integrated high-quality typography.
- **Web Storage API**: Remembers your font preference across sessions.

---

*Designed for clarity, efficiency, and aesthetics.*