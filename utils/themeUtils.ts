
import { Theme } from '../types';

// Helper to convert hex to RGB triplet (e.g., "255 255 255") for Tailwind opacity
const hexToRgb = (hex: string): string => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}`
    : '0 0 0';
};

export const applyTheme = (theme: Theme) => {
    const root = document.documentElement;
    Object.entries(theme.colors).forEach(([key, value]) => {
        // key is like '--color-primary', value is Hex
        // We convert hex to RGB triplet for the CSS variable
        root.style.setProperty(key, hexToRgb(value));
    });
};
