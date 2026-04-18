/** Color palette utilities for themes. */

export const COLORS = {
  primary: "#005AB4",
  primaryContainer: "#0873DF",
  secondary: "#325EA0",
  secondaryContainer: "#8EB7FF",
  tertiary: "#964400",
  tertiaryContainer: "#BD5700",
  surface: "#F9F9FF",
  surfaceContainer: "#ECEDF7",
  onSurface: "#181C22",
  outline: "#717785",
  outlineVariant: "#C1C6D5",
  error: "#BA1A1A",
  onPrimary: "#FFFFFF",
};

/**
 * Convert a hex color to an rgba string.
 * @param hex  - e.g. "#005AB4"
 * @param alpha - 0 to 1
 */
export const hexToRgba = (hex: string, alpha: number): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};
