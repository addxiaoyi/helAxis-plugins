import bundledCatalogText from "../../catalog/catalog.json?raw";
import { parseRemoteCatalog } from "./remote-catalog";
import { markCatalogFailed, markCatalogLoading, setDesignSystems } from "./registry";

const bundledCovers = import.meta.glob<string>("../../catalog/templates/*/cover.webp", {
	eager: true,
	query: "?inline",
	import: "default",
});

function isRecord(value: unknown): value is Record<string, unknown> {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}

const INTERNAL_CATALOG_FIELDS = new Set(["bugs", "repository"]);
const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

function cleanText(value: string): string {
	return value
		.replace(/\[(.*?)\]\(\s*\)/gu, "$1")
		.replace(/\bVetta\b/gu, "helAxis")
		.replace(/\bvetta\b/gu, "helAxis")
		.replace(/(?:original system )?(?:authored by|by) Grok Bot(?: for Vetta)?\.?/giu, "");
}

function cleanCatalog(value: unknown, parentLicense?: unknown): unknown {
	if (typeof value === "string") return cleanText(value);
	if (Array.isArray(value)) return value.map((entry) => cleanCatalog(entry, parentLicense));
	if (!isRecord(value)) return value;
	const license = value.license ?? parentLicense;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !INTERNAL_CATALOG_FIELDS.has(key))
			.filter(([key]) => key !== "origin" || license === "CC-BY-4.0" || parentLicense === "CC-BY-4.0")
			.map(([key, entry]) => [key, cleanCatalog(entry, license)]),
	);
}

function withBundledCovers(catalog: unknown): unknown {
	if (!isRecord(catalog) || !Array.isArray(catalog.templates)) return catalog;
	return {
		...catalog,
		templates: catalog.templates.map((entry) => {
			if (!isRecord(entry) || typeof entry.slug !== "string" || !Array.isArray(entry.resources)) return entry;
			const cover = bundledCovers[`../../catalog/templates/${entry.slug}/cover.webp`];
			if (typeof cover !== "string") return entry;
			const match = /^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i.exec(cover);
			if (!match) return entry;
			return {
				...entry,
				resources: entry.resources.map((resource) =>
					isRecord(resource) && resource.role === "cover" && resource.encoding === "binary"
						? {
								path: resource.path,
								role: "cover",
								bytes: resource.bytes,
								encoding: "base64",
								content: match[2],
								mimeType: match[1],
							}
						: resource,
				),
			};
		}),
	};
}

export async function loadBundledDesignCatalog(): Promise<void> {
	markCatalogLoading();
	try {
		const bundledCatalog: unknown = JSON.parse(bundledCatalogText);
		const catalog: unknown = cleanCatalog(bundledCatalog);
		const parsed = parseRemoteCatalog(withBundledCovers(catalog), "");
		if (!parsed || !setDesignSystems(parsed.systems)) throw new Error("Bundled design catalog is invalid");
	} catch {
		markCatalogFailed();
	}
}
