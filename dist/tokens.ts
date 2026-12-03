// Helyos design system 0.1.0 – GENERATED from tokens/tokens.json by scripts/build.mjs. Do not edit; change the source and rebuild.

export const version = "0.1.0";
export const themeIds = [
  "light",
  "dark",
  "contrast",
  "contrast-dark"
] as const;
export type ThemeId = (typeof themeIds)[number];

/** Colour and shadow values per theme. Use these where CSS variables cannot reach (MUI palette, canvas, video frames). */
export const themes = {
  "light": {
    "brand-blue": "#1397d4",
    "brand-teal": "#2bb6c9",
    "action": "#0c74a8",
    "action-hover": "#0a6290",
    "action-pressed": "#08537a",
    "on-action": "#ffffff",
    "blue-wash": "#e8f4fb",
    "on-blue-muted": "#d6eef9",
    "band": "#0c74a8",
    "ambulance-blue": "#2f64aa",
    "ink": "#0b1b2b",
    "text-body": "#34495d",
    "text-secondary": "#43596e",
    "text-muted": "#5d7288",
    "text-subtle": "#7b8fa1",
    "surface": "#ffffff",
    "surface-tint": "#f2f8fb",
    "surface-subtle": "#f5f8fa",
    "surface-footer": "#f7fafc",
    "surface-hover": "#f9fbfc",
    "media-bg": "#edf2f6",
    "border": "#e2e9ef",
    "border-strong": "#d5dfe8",
    "input-border": "#7d91a3",
    "input-border-hover": "#5d7288",
    "divider": "#eef2f6",
    "focus-ring": "rgba(12,116,168,0.15)",
    "emergency": "#e8663c",
    "emergency-text": "#b7481f",
    "emergency-text-hover": "#8f3815",
    "emergency-text-pressed": "#6e2b10",
    "emergency-bg": "#fbf3f0",
    "emergency-border": "#f0ddd6",
    "call-orange": "#c2511f",
    "call-orange-hover": "#a2421a",
    "call-orange-pressed": "#8a3816",
    "error": "#d32f2f",
    "error-text": "#b3261e",
    "error-bg": "#fdf1f0",
    "error-border": "#f2c4c0",
    "error-ring": "rgba(211,47,47,0.15)",
    "shadow-raised": "0 18px 44px rgba(11, 27, 43, 0.10)",
    "shadow-on-blue": "0 18px 44px rgba(11, 27, 43, 0.18)"
  },
  "dark": {
    "brand-blue": "#1786bd",
    "brand-teal": "#3cc6d8",
    "action": "#5bb8ea",
    "action-hover": "#7fc8ef",
    "action-pressed": "#a3d7f4",
    "on-action": "#06131c",
    "blue-wash": "#12324a",
    "on-blue-muted": "#d6eef9",
    "band": "#0e5a86",
    "ambulance-blue": "#24508a",
    "ink": "#e8eef3",
    "text-body": "#c6d2dc",
    "text-secondary": "#b4c2ce",
    "text-muted": "#94a7b7",
    "text-subtle": "#6e8294",
    "surface": "#0e1822",
    "surface-tint": "#13212d",
    "surface-subtle": "#111d28",
    "surface-footer": "#0a131b",
    "surface-hover": "#162533",
    "media-bg": "#1b2935",
    "border": "#233442",
    "border-strong": "#34495a",
    "input-border": "#587286",
    "input-border-hover": "#7891a3",
    "divider": "#1c2a36",
    "focus-ring": "rgba(91,184,234,0.28)",
    "emergency": "#f07a50",
    "emergency-text": "#ff9f7a",
    "emergency-text-hover": "#ffbda3",
    "emergency-text-pressed": "#ffd3c2",
    "emergency-bg": "#26160f",
    "emergency-border": "#4a2819",
    "call-orange": "#b84a1b",
    "call-orange-hover": "#a2421a",
    "call-orange-pressed": "#8a3816",
    "error": "#ff6b6b",
    "error-text": "#ff8a80",
    "error-bg": "#2b1214",
    "error-border": "#5c2226",
    "error-ring": "rgba(255,107,107,0.28)",
    "shadow-raised": "0 18px 44px rgba(0, 0, 0, 0.45)",
    "shadow-on-blue": "0 18px 44px rgba(0, 0, 0, 0.55)"
  },
  "contrast": {
    "brand-blue": "#005e8f",
    "brand-teal": "#00788a",
    "action": "#00527f",
    "action-hover": "#003f63",
    "action-pressed": "#002e49",
    "on-action": "#ffffff",
    "blue-wash": "#dceef9",
    "on-blue-muted": "#ffffff",
    "band": "#00527f",
    "ambulance-blue": "#1f4c85",
    "ink": "#000000",
    "text-body": "#0b1b2b",
    "text-secondary": "#1a2b3b",
    "text-muted": "#2e4153",
    "text-subtle": "#45586a",
    "surface": "#ffffff",
    "surface-tint": "#f2f8fb",
    "surface-subtle": "#f5f8fa",
    "surface-footer": "#eef3f7",
    "surface-hover": "#eaf2f8",
    "media-bg": "#e2e9ef",
    "border": "#5e7182",
    "border-strong": "#2e4153",
    "input-border": "#2e4153",
    "input-border-hover": "#0b1b2b",
    "divider": "#7a8c9c",
    "focus-ring": "rgba(0,82,127,0.35)",
    "emergency": "#b23a10",
    "emergency-text": "#8a2a08",
    "emergency-text-hover": "#6b1f05",
    "emergency-text-pressed": "#4f1703",
    "emergency-bg": "#fff1eb",
    "emergency-border": "#8a2a08",
    "call-orange": "#8f3510",
    "call-orange-hover": "#762b0c",
    "call-orange-pressed": "#5e2209",
    "error": "#a00012",
    "error-text": "#8c000f",
    "error-bg": "#ffedec",
    "error-border": "#a00012",
    "error-ring": "rgba(160,0,18,0.35)",
    "shadow-raised": "0 0 0 1px #2e4153",
    "shadow-on-blue": "0 0 0 2px #ffffff"
  },
  "contrast-dark": {
    "brand-blue": "#005e8f",
    "brand-teal": "#6fe0ee",
    "action": "#8fd3ff",
    "action-hover": "#b5e2ff",
    "action-pressed": "#d6efff",
    "on-action": "#000000",
    "blue-wash": "#0b2a40",
    "on-blue-muted": "#ffffff",
    "band": "#00395a",
    "ambulance-blue": "#163a66",
    "ink": "#ffffff",
    "text-body": "#f2f5f8",
    "text-secondary": "#e6ecf1",
    "text-muted": "#d2dce4",
    "text-subtle": "#b8c6d2",
    "surface": "#000000",
    "surface-tint": "#0a1520",
    "surface-subtle": "#060c12",
    "surface-footer": "#000000",
    "surface-hover": "#13212d",
    "media-bg": "#1b2935",
    "border": "#8a9dae",
    "border-strong": "#c2cfda",
    "input-border": "#c2cfda",
    "input-border-hover": "#ffffff",
    "divider": "#5c6f80",
    "focus-ring": "rgba(143,211,255,0.45)",
    "emergency": "#ff8f66",
    "emergency-text": "#ffb89c",
    "emergency-text-hover": "#ffd3c2",
    "emergency-text-pressed": "#ffe6dc",
    "emergency-bg": "#1f0e07",
    "emergency-border": "#ffb89c",
    "call-orange": "#8f3510",
    "call-orange-hover": "#762b0c",
    "call-orange-pressed": "#5e2209",
    "error": "#ff8a8a",
    "error-text": "#ffb3ad",
    "error-bg": "#240608",
    "error-border": "#ff8a8a",
    "error-ring": "rgba(255,138,138,0.45)",
    "shadow-raised": "0 0 0 1px #c2cfda",
    "shadow-on-blue": "0 0 0 2px #ffffff"
  }
} as const;
export type ColorToken = keyof (typeof themes)['light'];

export const spacing = {
  "space-1": "4px",
  "space-2": "8px",
  "space-3": "12px",
  "space-4": "16px",
  "space-5": "20px",
  "space-6": "24px",
  "space-7": "28px",
  "space-8": "32px",
  "space-10": "40px",
  "space-14": "56px",
  "space-18": "72px",
  "space-20": "80px",
  "space-22": "88px"
} as const;
export const radius = {
  "radius-xs": "3px",
  "radius-sm": "4px",
  "radius-md": "6px",
  "radius-lg": "8px"
} as const;
export const layout = {
  "container-max": "1320px",
  "gutter": "40px",
  "sidebar-width": "360px",
  "hero-media-width": "500px",
  "header-height": "126px"
} as const;
export const breakpoints = {
  "md": "760px",
  "lg": "1100px",
  "xl": "1320px"
} as const;
export const fonts = {
  "display": "Manrope, system-ui, sans-serif",
  "sans": "\"IBM Plex Sans\", system-ui, sans-serif",
  "mono": "\"IBM Plex Mono\", ui-monospace, monospace"
} as const;
export const type = {
  "display": {
    "family": "display",
    "fontSize": "58px",
    "lineHeight": 1.05,
    "fontWeight": 700,
    "letterSpacing": "-0.025em"
  },
  "h1": {
    "family": "display",
    "fontSize": "48px",
    "lineHeight": 1.09,
    "fontWeight": 700,
    "letterSpacing": "-0.02em"
  },
  "h2": {
    "family": "display",
    "fontSize": "40px",
    "lineHeight": 1.15,
    "fontWeight": 700,
    "letterSpacing": "-0.015em"
  },
  "h2-compact": {
    "family": "display",
    "fontSize": "34px",
    "lineHeight": 1.2,
    "fontWeight": 700,
    "letterSpacing": "-0.015em"
  },
  "prose-h2": {
    "family": "display",
    "fontSize": "30px",
    "lineHeight": 1.2,
    "fontWeight": 700,
    "letterSpacing": "-0.015em"
  },
  "stat": {
    "family": "display",
    "fontSize": "30px",
    "lineHeight": 1,
    "fontWeight": 700,
    "letterSpacing": "normal"
  },
  "card-title": {
    "family": "display",
    "fontSize": "19px",
    "lineHeight": 1.3,
    "fontWeight": 700,
    "letterSpacing": "normal"
  },
  "lead": {
    "family": "sans",
    "fontSize": "19px",
    "lineHeight": 1.6,
    "fontWeight": 400,
    "letterSpacing": "normal"
  },
  "prose": {
    "family": "sans",
    "fontSize": "17px",
    "lineHeight": 1.75,
    "fontWeight": 400,
    "letterSpacing": "normal"
  },
  "body": {
    "family": "sans",
    "fontSize": "15px",
    "lineHeight": 1.6,
    "fontWeight": 400,
    "letterSpacing": "normal"
  },
  "button": {
    "family": "sans",
    "fontSize": "16px",
    "lineHeight": 1,
    "fontWeight": 600,
    "letterSpacing": "normal"
  },
  "caption": {
    "family": "sans",
    "fontSize": "13px",
    "lineHeight": 1.45,
    "fontWeight": 400,
    "letterSpacing": "normal"
  },
  "eyebrow": {
    "family": "sans",
    "fontSize": "13px",
    "lineHeight": 1.3,
    "fontWeight": 600,
    "letterSpacing": "0.08em"
  },
  "placeholder-label": {
    "family": "mono",
    "fontSize": "12px",
    "lineHeight": 1.3,
    "fontWeight": 400,
    "letterSpacing": "0.08em"
  }
} as const;
export type TypeStyle = keyof typeof type;

/** var(--name): the themed value, for inline styles in apps that load tokens.css. */
export const cssVar = (name: ColorToken | `space-${string}` | `radius-${string}`) => `var(--${name})`;
