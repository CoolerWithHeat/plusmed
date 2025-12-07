import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { biomePlugin } from "@pbr1111/vite-plugin-biome";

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
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
});
