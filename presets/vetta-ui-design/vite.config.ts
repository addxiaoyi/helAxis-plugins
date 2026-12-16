import { readFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import { vettaPluginFederation } from "@vetta-org/plugin-vite";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		{
			name: "design-catalog-third-party-notices",
			generateBundle() {
				for (const file of ["LICENSE-VoltAgent", "THIRD-PARTY-NOTICES.md"]) {
					this.emitFile({
						type: "asset",
						fileName: `assets/catalog/${file}`,
						source: readFileSync(new URL(`./catalog/${file}`, import.meta.url)),
					});
				}
			},
		},
		tailwindcss(),
		vettaPluginFederation({
			name: "vetta_ui_design",
			entry: "./src/index.tsx",
		}),
	],
	esbuild: {
		jsx: "automatic",
		jsxImportSource: "react",
	},
});
