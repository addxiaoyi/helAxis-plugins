import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

export const pluginRoot = resolve(import.meta.dirname, "..");
export const runtimeLock = JSON.parse(readFileSync(join(pluginRoot, "runtime-lock.json"), "utf8"));
export const runtimeRoot = resolve(
	process.env.HELAXIS_PROXY_RUNTIME_DIR || join(pluginRoot, "resources", "runtime"),
	runtimeLock.version,
);

export function selectedPlatforms(environment = process.env) {
	const selection =
		environment.HELAXIS_RUNTIME_PLATFORMS ||
		environment.VETTA_VENDOR_PLATFORM ||
		environment.VETTA_CLI_TARGET_PLATFORMS ||
		`${process.platform}-${process.arch}`;
	const platforms = [...new Set(selection.split(",").map((platform) => platform.trim()))];
	for (const platform of platforms) {
		if (!Object.hasOwn(runtimeLock.platforms, platform)) {
			throw new Error(`Unsupported CLIProxyAPI runtime platform: ${platform}`);
		}
	}
	return platforms;
}

export function runtimeArchivePath(platform, asset) {
	return join(runtimeRoot, platform, `${asset.destination}.${asset.archive}`);
}

export function bundledRuntimeAssets() {
	const virtualId = "virtual:helaxis-proxy-runtime";
	const resolvedId = `\0${virtualId}`;
	return {
		name: "helaxis-proxy-bundled-runtime",
		resolveId(id) {
			return id === virtualId ? resolvedId : undefined;
		},
		load(id) {
			if (id !== resolvedId) return undefined;
			const entries = selectedPlatforms().map((platform) => {
				const assets = runtimeLock.platforms[platform].map((asset) => {
					const archivePath = runtimeArchivePath(platform, asset);
					if (!existsSync(archivePath)) {
						throw new Error(`CLIProxyAPI runtime is missing: ${archivePath}. Run bun run prepare:runtime.`);
					}
					const reference = this.emitFile({
						type: "asset",
						fileName: `runtime/${platform}/${asset.destination}.${asset.archive}`,
						source: readFileSync(archivePath),
					});
					return `{destination:${JSON.stringify(asset.destination)},url:import.meta.ROLLUP_FILE_URL_${reference}}`;
				});
				return `${JSON.stringify(platform)}:[${assets.join(",")}]`;
			});
			return `export const runtimeAssets = {${entries.join(",")}};`;
		},
	};
}
