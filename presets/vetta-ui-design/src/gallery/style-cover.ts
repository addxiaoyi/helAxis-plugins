import type { DesignSystem } from "../design-systems/types";

export interface StyleCoverRef {
	url: string;
	content?: string;
	mimeType?: string;
	bytes: number;
	version: string;
}

function coverKey(ref: StyleCoverRef): string {
	const version = ref.version.replace(/[^A-Za-z0-9._-]+/g, "-");
	return `${ref.url}.${version || "0"}.${ref.bytes}`;
}

const loaded = new Map<string, string>();

export function styleCoverRef(system: DesignSystem): StyleCoverRef | null {
	const cover = system.resources.find((resource) => resource.role === "cover");
	if (cover?.encoding !== "base64") return null;
	return {
		url: `catalog/${system.id}/${cover.path}`,
		content: cover.content,
		mimeType: cover.mimeType,
		bytes: cover.bytes,
		version: system.version ?? "",
	};
}

export function coverStoragePath(ref: StyleCoverRef): string {
	return `design-covers/${coverKey(ref).replace(/[^A-Za-z0-9._-]+/g, "-")}.b64`;
}

export function cachedStyleCover(ref: StyleCoverRef): string | null {
	const key = coverKey(ref);
	const cached = loaded.get(key);
	if (cached) return cached;
	if (!ref.content) return null;
	const dataUrl = `data:${ref.mimeType ?? "image/webp"};base64,${ref.content}`;
	loaded.set(key, dataUrl);
	return dataUrl;
}

export function resetStyleCoverCache(): void {
	loaded.clear();
}
