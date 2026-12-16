import type { ManagedPluginContext, ServiceStatus } from "./runtime-contract";
import { SERVICE_ID } from "./proxy-client";
import { runtimeAssets } from "virtual:helaxis-proxy-runtime";

type RuntimeAsset = { destination: string; url: string };

async function readBundledArchive(asset: RuntimeAsset): Promise<{ destination: string; data: string }> {
	const response = await fetch(new URL(asset.url, import.meta.url));
  if (!response.ok) throw new Error(`Bundled runtime is unavailable: ${asset.destination} (HTTP ${response.status})`);
  const archive = await response.blob();
  const payload = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error ?? new Error(`Cannot read bundled runtime: ${asset.destination}`));
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error(`Invalid bundled runtime: ${asset.destination}`));
        return;
      }
      resolve(reader.result.slice(reader.result.indexOf(",") + 1));
    };
    reader.readAsDataURL(archive);
  });
  return { destination: asset.destination, data: payload };
}

let provisioning: Promise<ServiceStatus> | undefined;

export function ensureServiceStarted(context: ManagedPluginContext): Promise<ServiceStatus> {
  if (provisioning) return provisioning;
  provisioning = (async () => {
    let status = await context.services.getStatus(SERVICE_ID);
    if (status.phase === "ready") return status;
    if (!status.installed) {
      const { tag } = await context.services.getPlatform();
      const assets = runtimeAssets[tag];
      if (!assets) throw new Error(`This plugin package does not include the ${tag} runtime. Install a matching helAxis build.`);
      const payloads = [];
      for (const asset of assets) payloads.push(await readBundledArchive(asset));
      status = await context.services.install(SERVICE_ID, payloads);
      if (!status.installed) throw new Error(status.message ?? "Runtime installation failed");
    }
    return context.services.start(SERVICE_ID);
  })().finally(() => { provisioning = undefined; });
  return provisioning;
}

export { runtimeAssets };
