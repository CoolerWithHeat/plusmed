/** @type {import('tailwindcss').Config} */

import { fontFamily, screens } from "tailwindcss/defaultTheme";

const {
	default: flattenColorPalette,
} = require("tailwindcss/lib/util/flattenColorPalette");

export default {
	content: [
		"./src/**/*.{js,ts,jsx,tsx}",
		"./components/**/*.{js,ts,jsx,tsx}",
		"./app/**/*.{js,ts,jsx,tsx}",
	],
	darkMode: "class",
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
				background: "hsl(var(--background))",
				foreground: "hsl(var(--foreground))",
				active: "hsl(var(--active))",
				"vibrant-orange": "hsl(var(--vibrant-orange))",
				"breadcrumb-inactive": "hsl(var(--breadcrumb-inactive))",
				lavender: "hsl(var(--lavender))",
				"text-saturation": "hsl(var(--text-saturation))",
				"vibe-pure-pink": "hsl(var(--vibe-pure-pink))",
				line: "var(--line)",
				"specialist-text": "hsl(var(--specialist-text))",
				"specialist-text-muted": "hsl(var(--specialist-text-muted))",
				"specialist-primary-hover": "hsl(var(--specialist-primary-hover))",
				"specialist-primary-light": "hsl(var(--specialist-primary-light))",
				"specialist-primary-light-hover":
					"hsl(var(--specialist-primary-light-hover))",
				"specialist-gray-background": "hsl(var(--specialist-gray-background))",
				"specialist-pink": "hsl(var(--specialist-pink))",
				"specialist-pink-light": "hsl(var(--specialist-pink-light))",
				"specialist-red-dark": "hsl(var(--specialist-red-dark))",
				"specialist-button-hover": "hsl(var(--specialist-button-hover))",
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
				danger: "hsl(var(--danger))",
				"danger-dark": "hsl(var(--danger-dark))",
				"neutral-subtitle": "hsl(var(--neutral-subtitle))",
				"text-secondary": "hsl(var(--text-secondary))",
				sidebar: {
					background: "var(--sidebar)",
					foreground: "var(--sidebar-foreground)",
					primary: "var(--sidebar-primary)",
					"primary-foreground": "var(--sidebar-primary-foregrond)",
					accent: "var(--sidebar-accent)",
					"accent-foreground": "var(--sidebar-accent-foregrond)",
					border: "var(--sidebar-border)",
					ring: "var(--sidebar-ring)",
				},
				message: {
					received: "hsl(var(--message-received))",
					sent: "hsl(var(--message-sent))",
					"sent-foreground": "hsl(var(--message-sent-foreground))",
				},
			},

			width: {
				500: "500px",
				400: "400px",
				350: "350px",
				300: "300px",
				px: "1px",
				800: "800px",
				580: "580px",
				600: "600px",
				700: "700px",
				900: "900px",
			},
			height: {
				500: "500px",
				400: "400px",
				350: "350px",
				300: "300px",
				250: "250px",
				200: "200px",
				800: "800px",
				700: "700px",
				580: "580px",
				600: "600px",
				900: "900px",
				px: "1px",
			},
			maxWidth: {
				500: "500px",
				400: "400px",
				300: "300px",
				350: "350px",
				600: "600px",
				900: "900px",
				px: "1px",
			},

			boxShadow: {
				soft: "var(--shadow-soft)",
				message: "var(--shadow-message)",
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
				"fade-in": {
					from: { opacity: "0", transform: "translateY(8px)" },
					to: { opacity: "1", transform: "translateY(0)" },
				},
				"slide-in-left": {
					from: { opacity: "0", transform: "translateX(-12px)" },
					to: { opacity: "1", transform: "translateX(0)" },
				},
				"slide-in-right": {
					from: { opacity: "0", transform: "translateX(12px)" },
					to: { opacity: "1", transform: "translateX(0)" },
				},
				"pulse-soft": {
					"0%, 100%": { opacity: "1" },
					"50%": { opacity: "0.7" },
				},
			},

			// Defining custom animations using the keyframes defined above
			animation: {
				"accordion-down": "accordion-down 0.2s ease-out",
				"accordion-up": "accordion-up 0.2s ease-out",
				"caret-blink": "caret-blink 1.25s ease-out infinite",
				"fade-in": "fade-in 0.3s ease-out",
				"slide-in-left": "slide-in-left 0.3s ease-out",
				"slide-in-right": "slide-in-right 0.3s ease-out",
				"pulse-soft": "pulse-soft 2s ease-in-out infinite",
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
	plugins: [
		require("tailwindcss-animate"),
		require("@tailwindcss/line-clamp"),
		addVariablesForColors,
	],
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
