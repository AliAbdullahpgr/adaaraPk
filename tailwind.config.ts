import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        emerald: {
          DEFAULT: "#1B4D3E",
          50: "#E8F5F0",
          100: "#C5E6DA",
          200: "#9FD4C3",
          300: "#78C2AB",
          400: "#5BB399",
          500: "#3DA487",
          600: "#2F8A70",
          700: "#246B57",
          800: "#1B4D3E", // Primary Dark
          900: "#0F2D24", // Deepest
          950: "#081C15",
        },
        gold: {
          DEFAULT: "#D4AF37", // Muted Gold
          50: "#FCF8EB",
          100: "#F7EDCD",
          200: "#EFDEA0",
          300: "#E7CF73",
          400: "#DFC046",
          500: "#D4AF37",
          600: "#B8952A",
          700: "#8E7321",
          800: "#645117",
          900: "#3A2F0E",
        },
        cream: {
          DEFAULT: "#FDF8F3", // Paper/Off-white
          50: "#FEFCFA",
          100: "#FDF8F3",
          200: "#F8EDE1",
          300: "#F3E2CF",
          400: "#EED7BD",
          500: "#E9CCAB",
        },
        charcoal: {
          DEFAULT: "#2D2D2D",
          50: "#FAFAFA",
          100: "#F5F5F5",
          200: "#E5E5E5",
          300: "#D4D4D4",
          400: "#A3A3A3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
          950: "#0A0A0A",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        'display-xl': ['6rem', { lineHeight: '0.9', letterSpacing: '-0.02em' }],
        'display': ['4.5rem', { lineHeight: '0.95', letterSpacing: '-0.01em' }],
        'heading-lg': ['3rem', { lineHeight: '1.1' }],
        'heading': ['2.5rem', { lineHeight: '1.1' }],
        'heading-sm': ['1.875rem', { lineHeight: '1.2' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'body': ['1rem', { lineHeight: '1.5' }],
        'caption': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.1em' }],
      },
      spacing: {
        'section': '6rem',
        'section-sm': '4rem',
        'container-x': '3rem',
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out forwards",
        "slide-up": "slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-down": "slideDown 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "scale-in": "scaleIn 0.5s ease-out forwards",
        "fade-in-up": "fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        }
      },
      backgroundImage: {
        "noise": "url('/noise.png')",
      }
    },
  },
  plugins: [],
};

export default config;
