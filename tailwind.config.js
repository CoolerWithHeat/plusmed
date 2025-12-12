/** @type {import('tailwindcss').Config} */

import { fontFamily, screens } from "tailwindcss/defaultTheme";

const {
  default: flattenColorPalette,
} = require("tailwindcss/lib/util/flattenColorPalette");

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",],
  theme: {
    extend: {
      container: {
        center: true,
        padding: {
          DEFAULT: "0.5rem",
          sm: "1rem",
          lg: "2rem",
          xl: "3rem",
          "2xl": "4rem",
        },
      },

      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        "layout-background": "hsl(var(--layout-background))",
        active: "hsl(var(--active))",
        "vibrant-orange": "hsl(var(--vibrant-orange))",
        veil: "hsla(var(--veil))",
        "breadcrumb-inactive": "hsl(var(--breadcrumb-inactive))",
        lavender: "hsl(var(--lavender))",
        "text-color": "hsl(var(--text-color))",
        "vibe-pure-pink": "hsl(var(--vibe-pure-pink))",
        "line": "var(--line)",
        "sp-text": "hsl(var(--sp-text))",
        "sp-text-muted": "hsl(var(--sp-text-muted))",
        "sp-primary-hover": "hsl(var(--sp-primary-hover))",
        "sp-primary-light": "hsl(var(--sp-primary-light))",
        "sp-primary-light-hover": "hsl(var(--sp-primary-light-hover))",
        "sp-gray-bg": "hsl(var(--sp-gray-bg))",
        "sp-pink": "hsl(var(--sp-pink))",
        "sp-pink-light": "hsl(var(--sp-pink-light))",
        "sp-red-dark": "hsl(var(--sp-red-dark))",
        "sp-btn-hover": "hsl(var(--sp-btn-hover))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        brand: {
          blue: "hsl(var(--brand-blue))",
        },
        "brand-red": "#E90D33",
        "brand-red-dark": "#82182a",
        "gray-light": "#EEEEEE80",
        "text-muted-light": "#000D2480",
      },

      width: {
        500: "500px",
        400: "400px",
        350: "350px",
        300: "300px",
        px: "1px",
        800: '800px',
        580: '580px',
        600: '600px',
        700: '700px',
        900: '900px'
      },
      height: {
        500: "500px",
        400: "400px",
        350: "350px",
        300: "300px",
        250: "250px",
        200: "200px",
        800: '800px',
        700: '700px',
        580: '580px',
        600: '600px',
        900: '900px',
        px: "1px",
      },
      maxWidth: {
        500: "500px",
        400: "400px",
        300: "300px",
        350: "350px",
        600: '600px',
        900: '900px',
        px: "1px",
      },
      minWidth: {
        500: "500px",
        400: "400px",
        350: "350px",
        300: "300px",
        px: "1px",
      },
      maxHeight: {
        500: "500px",
        400: "400px",
        350: "350px",
        300: "300px",
        px: "1px",
      },

      minHeight: {
        500: "500px",
        400: "400px",
        350: "350px",
        300: "300px",
        px: "1px",
      },

      borderRadius: {
        lg: "var(--radius)",
        xs: "calc(var(--radius) - 8px)",
        sm: "calc(var(--radius) - 6px)",
        md: "calc(var(--radius) - 4px)",
        px: "1px",
        half: "50%",
      },

      spacing: {
        px: "1px",
      },

      borderWidth: {
        px: "1px",
      },

      inset: {
        px: "1px",
      },

      fontFamily: {
        sans: ["Mont Sans", ...fontFamily.sans],
        mono: ["IBM Plex Mono", ...fontFamily.mono],
        montserrat: ["Montserrat", ...fontFamily.sans],
      },

      margin: {
        px: "1px",
      },

      outlineWidth: {
        px: "1px",
      },

      ringWidth: {
        px: "1px",
      },

      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
      },

      // Defining custom animations using the keyframes defined above
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
      },
    },

    // Extending the screen breakpoints with a custom 'xs' size
    screens: {
      xs: "475px",
      "responsive:md-mobile": { max: "600px" },
      "responsive-mobile": { max: "768px" },
      "responsive-xs": { max: "550px" },
      ...screens,
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/line-clamp"), addVariablesForColors],
};

function addVariablesForColors({ addBase, theme }) {
  const allColors = flattenColorPalette(theme("colors"));
  const newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val]),
  );

  addBase({
    ":root": newVars,
  });
}
