/**
 * App-wide design tokens.
 * Import from any screen / component to stay consistent.
 */

export const COLORS = {
  // Brand
  primary: "#0D9488", // teal-600 – main accent
  primaryDark: "#0F766E", // teal-700 – pressed / darker
  primaryLight: "#CCFBF1", // teal-100 – subtle tint
  primaryGhost: "rgba(13,148,136,0.08)",

  // Gradients (for LinearGradient)
  gradientStart: "#0F766E", // teal-700
  gradientEnd: "#06B6D4", // cyan-500

  // Surfaces
  bg: "#F8FAFC", // slate-50
  card: "#FFFFFF",
  chatBg: "#F1F5F9", // slate-100

  // Text
  textPrimary: "#0F172A", // slate-900
  textSecondary: "#64748B", // slate-500
  textMuted: "#94A3B8", // slate-400

  // Borders & dividers
  border: "#E2E8F0", // slate-200
  divider: "#F1F5F9",

  // Bubbles
  bubbleSent: "#0D9488",
  bubbleSentText: "#FFFFFF",
  bubbleReceived: "#FFFFFF",
  bubbleReceivedText: "#0F172A",
  bubbleTimeSent: "rgba(255,255,255,0.7)",
  bubbleTimeReceived: "#94A3B8",

  // Misc
  danger: "#EF4444",
  white: "#FFFFFF",
  black: "#000000",
  overlay: "rgba(0,0,0,0.3)",
};

export const SHADOWS = {
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  lg: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
};

export const RADIUS = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  full: 9999,
};
