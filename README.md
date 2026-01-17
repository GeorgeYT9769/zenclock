# ZenClock AMOLED

A minimalist, high-contrast clock application specifically engineered for AMOLED and OLED displays. By utilizing true black (#000000) backgrounds, ZenClock minimizes power consumption on supported screens while providing a sophisticated, distraction-free timekeeping experience.

## ✨ Features

- **True Black Background**: Optimized for battery saving on AMOLED/OLED screens.
- **Dynamic Typography**: Swipe left or right (or use arrow keys) to cycle through a curated collection of modern, classic, and futuristic fonts.
- **Custom Font Support**: Easily add your own `.ttf` files to personalize the experience.
- **Adaptive Interface**: Supports both landscape and portrait orientations.
- **Intelligent UI**: Controls fade away automatically for a completely clean display.
- **Fullscreen Mode**: Toggle fullscreen for a dedicated clock experience.

## 🚀 Deployment Instructions (GitHub Pages)

Because this app uses React and TypeScript (`.tsx`), it cannot be served directly as-is on GitHub Pages without a build step. Browsers only understand JavaScript.

### Option 1: Use a Build Tool (Recommended)
1. Initialize a project using [Vite](https://vitejs.dev/): `npm create vite@latest zen-clock -- --template react-ts`
2. Move these files into the `src` folder of that project.
3. Run `npm run build`.
4. Deploy the contents of the `dist` folder to GitHub Pages.

### Option 2: Local Development
Simply open this folder in a modern IDE like VS Code with the "Live Preview" or similar extension that handles TypeScript transpilation on the fly.

## 🛠️ How to Add Custom Fonts

1. Create a folder named `fonts` in the project root.
2. Place your `.ttf` font files inside that folder (e.g., `Digital-Display.ttf`).
3. Open `constants.ts`.
4. Add the filename to the `USER_FONTS_FILENAMES` array.

## ⌨️ Controls

- **Swipe Left/Right**: Change current font.
- **Arrow Keys (Left/Right)**: Change current font.
- **Touch/Mouse Move**: Reveal UI controls and font information.
- **Fullscreen Icon (Top Right)**: Toggle browser fullscreen mode.

---

*Designed for clarity, efficiency, and aesthetics.*