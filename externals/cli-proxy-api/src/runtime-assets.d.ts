declare module "virtual:helaxis-proxy-runtime" {
	type PlatformTag = "win32-x64" | "win32-arm64" | "darwin-x64" | "darwin-arm64" | "linux-x64" | "linux-arm64";
	export const runtimeAssets: Partial<Record<PlatformTag, { destination: string; url: string }[]>>;
}
