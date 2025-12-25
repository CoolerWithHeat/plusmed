import { biomePlugin } from "@pbr1111/vite-plugin-biome";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, type UserConfig } from "vite";

// Source - https://stackoverflow.com/a/76666584
// Posted by Ashe
// Retrieved 2025-12-25, License - @techcoder444

export default defineConfig(({ mode }): UserConfig => {
	const isProduction = mode === "production";
	const config: UserConfig = {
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
				"@": path.resolve(__dirname, "src"),
			},
		},
	};
	if (!isProduction) {
		config.define = {
			"process.env": {},
			global: {},
		};
	}
	return config;
});
