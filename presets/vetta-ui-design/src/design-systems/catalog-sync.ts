import type { PluginContext } from "@vetta-org/plugin-sdk";
import { loadBundledDesignCatalog } from "./bundled-catalog";

export const DESIGN_CATALOG_SOURCES: readonly string[] = [];

export function repoRootUrl(_catalogUrl?: string): string {
	return "";
}

export function isCacheFresh(fetchedAt: string, now: number, ttlMs = 5 * 60 * 1000): boolean {
	const stamp = Date.parse(fetchedAt);
	const age = now - stamp;
	return Number.isFinite(stamp) && age >= 0 && age < ttlMs;
}

export interface RefreshOptions {
	force?: boolean;
}

export async function refreshDesignCatalog(
	_ctx?: PluginContext,
	_now = Date.now(),
	_options: RefreshOptions = {},
): Promise<void> {
	await loadBundledDesignCatalog();
}
