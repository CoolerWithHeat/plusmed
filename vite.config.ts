import { biomePlugin } from "@pbr1111/vite-plugin-biome";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
	css: {
		lightningcss: {
			drafts: {},
		},
	},
	plugins: [
		react({
			babel: {
				plugins: [["babel-plugin-react-compiler"]],
			},
		}),
		biomePlugin(),
	],
	build: {
			outDir: "build",
			sourcemap: "inline",
		},

	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
});
