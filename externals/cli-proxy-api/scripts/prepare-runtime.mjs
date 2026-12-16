import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { dirname } from "node:path";
import { runtimeArchivePath, runtimeLock, selectedPlatforms } from "./runtime-assets.mjs";

const platforms = process.argv.includes("--all") ? Object.keys(runtimeLock.platforms) : selectedPlatforms();
const curl = process.platform === "win32" ? "curl.exe" : "curl";

for (const platform of platforms) {
	for (const asset of runtimeLock.platforms[platform]) {
		const archivePath = runtimeArchivePath(platform, asset);
		if (existsSync(archivePath) && statSync(archivePath).size > 0) {
			console.log(`[proxy-runtime] cached ${platform}/${asset.destination}`);
			continue;
		}
		mkdirSync(dirname(archivePath), { recursive: true });
		const download = spawnSync(
			curl,
			[
				"--fail",
				"--location",
				"--silent",
				"--show-error",
				"--connect-timeout",
				"15",
				"--max-time",
				"240",
				"--output",
				archivePath,
				asset.url,
			],
			{ stdio: "inherit", windowsHide: true },
		);
		if (download.error) throw download.error;
		if (download.status !== 0) {
			throw new Error(`CLIProxyAPI runtime preparation failed: ${platform}/${asset.destination}`);
		}
		console.log(`[proxy-runtime] prepared ${platform}/${asset.destination}`);
	}
}
