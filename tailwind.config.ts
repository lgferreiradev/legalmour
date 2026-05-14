import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      /* ── Cores (DESIGN_SYSTEM.md §2) ── */
      colors: {
        lg: {
          noir: "#0A0A0B",
          onyx: "#141416",
          graphite: "#1F1F22",
          bordeaux: {
            DEFAULT: "#8B1A2B",
            deep: "#5C0F1C",
            glow: "#B82236",
          },
          pearl: {
            DEFAULT: "#F5F2EC",
            dim: "#C9C5BD",
          },
          silver: "#8E8A82",
          success: "#2E7D5B",
          warning: "#B8860B",
          error: "#A02334",
        },
      },

      /* ── Tipografia (DESIGN_SYSTEM.md §3) ── */
      fontFamily: {
        display: [
          "var(--font-cormorant)",
          "Playfair Display",
          "Georgia",
          "serif",
        ],
        title: [
          "var(--font-cinzel)",
          "Trajan Pro",
          "Cormorant Garamond",
          "serif",
        ],
        body: [
          "var(--font-inter)",
          "Helvetica Neue",
          "system-ui",
          "sans-serif",
        ],
      },

      fontSize: {
        hero: ["clamp(3.5rem, 7vw, 6rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        h1: ["clamp(2.5rem, 5vw, 4rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        h2: ["clamp(2rem, 4vw, 3rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        h3: ["1.75rem", { lineHeight: "1.2", letterSpacing: "-0.005em" }],
        "h3-mobile": ["1.5rem", { lineHeight: "1.2", letterSpacing: "-0.005em" }],
        h4: ["1.25rem", { lineHeight: "1.3", letterSpacing: "0" }],
        "h4-mobile": ["1.125rem", { lineHeight: "1.3", letterSpacing: "0" }],
        "body-lg": ["1.0625rem", { lineHeight: "1.65", letterSpacing: "0" }],
        body: ["1rem", { lineHeight: "1.65", letterSpacing: "0" }],
        small: ["0.9375rem", { lineHeight: "1.5", letterSpacing: "0" }],
        "small-mobile": ["0.875rem", { lineHeight: "1.5", letterSpacing: "0" }],
        micro: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.08em" }],
      },

      /* ── Espaçamento (DESIGN_SYSTEM.md §4) ── */
      spacing: {
        "2xs": "0.25rem",
        xs: "0.5rem",
        sm: "0.75rem",
        md: "1rem",
        lg: "1.5rem",
        xl: "2rem",
        "2xl": "3rem",
        "3xl": "4rem",
        "4xl": "6rem",
        "5xl": "8rem",
      },

      /* ── Container (DESIGN_SYSTEM.md §4.2) ── */
      maxWidth: {
        container: "1280px",
      },

      /* ── Breakpoints são os padrões do Tailwind, alinhados com DS §4.3 ── */

      /* ── Border Radius (DESIGN_SYSTEM.md §5.1) ── */
      borderRadius: {
        "lg-sm": "2px",
        "lg-md": "4px",
        "lg-lg": "8px",
        "lg-xl": "16px",
        "lg-full": "9999px",
      },

      /* ── Sombras (DESIGN_SYSTEM.md §5.2) ── */
      boxShadow: {
        "lg-sm": "0 1px 2px rgba(10, 10, 11, 0.06)",
        "lg-md": "0 4px 12px rgba(10, 10, 11, 0.08), 0 2px 4px rgba(10, 10, 11, 0.04)",
        "lg-lg": "0 12px 32px rgba(10, 10, 11, 0.12), 0 4px 8px rgba(10, 10, 11, 0.06)",
        "lg-glow-bordeaux": "0 0 24px rgba(139, 26, 43, 0.35)",
        "lg-glow-pearl": "0 0 32px rgba(245, 242, 236, 0.08)",
        "lg-inset": "inset 0 2px 4px rgba(0, 0, 0, 0.4)",
      },

      /* ── Gradientes como backgrounds (DESIGN_SYSTEM.md §2.3) ── */
      backgroundImage: {
        "lg-brushed": "linear-gradient(180deg, #0A0A0B 0%, #1F1F22 50%, #0A0A0B 100%)",
        "lg-bordeaux": "linear-gradient(135deg, #B82236 0%, #8B1A2B 50%, #5C0F1C 100%)",
        "lg-bordeaux-hover": "linear-gradient(135deg, #C42440 0%, #9A1D30 50%, #6B1220 100%)",
        "lg-spotlight": "radial-gradient(circle at 50% 30%, rgba(184, 34, 54, 0.15) 0%, transparent 60%)",
        "lg-vignette": "radial-gradient(ellipse at center, transparent 40%, rgba(10, 10, 11, 0.7) 100%)",
        "lg-divider": "linear-gradient(90deg, transparent 0%, #C9C5BD 50%, transparent 100%)",
      },

      /* ── Easings (DESIGN_SYSTEM.md §8.1) ── */
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-quad": "cubic-bezier(0.45, 0, 0.55, 1)",
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },

      /* ── Durações (DESIGN_SYSTEM.md §8.2) ── */
      transitionDuration: {
        fast: "200ms",
        base: "400ms",
        slow: "600ms",
        slower: "1000ms",
      },

      /* ── Animações ── */
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(32px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { left: "-100%" },
          "100%": { left: "100%" },
        },
        pulse: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.05)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 1000ms cubic-bezier(0.16, 1, 0.3, 1) both",
        shimmer: "shimmer 800ms ease-in-out",
        "pulse-subtle": "pulse 2s cubic-bezier(0.45, 0, 0.55, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
