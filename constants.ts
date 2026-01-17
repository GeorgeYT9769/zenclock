
export interface FontStyle {
  name: string;
  fontFamily: string;
  isCustom?: boolean;
}

/**
 * GOOGLE FONTS
 * These are loaded via the Google Fonts API in index.html
 */
export const GOOGLE_FONTS: FontStyle[] = [
  { name: 'Modern Sans', fontFamily: "'Inter', sans-serif" },
  { name: 'Minimalist', fontFamily: "'Montserrat', sans-serif" },
  { name: 'Classic Serif', fontFamily: "'Playfair Display', serif" },
  { name: 'Developer Mono', fontFamily: "'JetBrains Mono', monospace" },
  { name: 'Digital/Sci-Fi', fontFamily: "'Orbitron', sans-serif" },
  { name: 'Retro Arcade', fontFamily: "'Bungee', cursive" },
  { name: 'Coding Terminal', fontFamily: "'Roboto Mono', monospace" },
  { name: 'Futuristic', fontFamily: "'Space Grotesk', sans-serif" },
  { name: 'Gothic', fontFamily: "'UnifrakturMaguntia', serif" },
];

/**
 * USER CUSTOM FONTS
 * To add a font:
 * 1. Create a folder named 'fonts' in the project root.
 * 2. Drop your .ttf file there (e.g., MyFont.ttf).
 * 3. Add the filename to the array below.
 */
export const USER_FONTS_FILENAMES: string[] = [
  // Example: 'DigitalDisplay.ttf',
  // Example: 'Roboto-Bold.ttf',
];

// Helper to convert filename to a display name
export const getCustomFonts = (): FontStyle[] => {
  return USER_FONTS_FILENAMES.map(filename => {
    const name = filename.replace(/\.[^/.]+$/, "").replace(/-/g, " ");
    return {
      name: name,
      fontFamily: `CustomFont_${name.replace(/\s/g, "")}`,
      isCustom: true,
      url: `fonts/${filename}`
    } as FontStyle & { url: string };
  });
};
