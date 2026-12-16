import { useTranslation } from "@vetta-org/plugin-sdk";
import { type JSX, useEffect, useState } from "react";
import type { BrowserRuntimeController, RuntimeStatus } from "../runtime/runtime-controller";
import { CapabilitiesSection, CliSection, ComparisonSection, PromptsSection } from "./GuideSections";
import { RuntimeSection } from "./RuntimeSection";

/**
 * 面板需要的副作用出口。全部走 props 注入，组件本身不 import ctx——
 * 这样整页可以在 DOM 测试里用窄 fake 测出来，不必挂真实宿主。
 */
export interface BrowserConsolePorts {
	runtime: BrowserRuntimeController;
}

/**
 * 页面骨架与「设置 → 更多选项」里的其他插件页一致：同宽的居中栏、15px 标题加一行说明，
 * 分组卡片与按钮全部来自宿主（SettingSection / Button），不自绘。
 */
export function BrowserConsole({ ports }: { ports: BrowserConsolePorts }): JSX.Element {
	const { t } = useTranslation();
	const [status, setStatus] = useState<RuntimeStatus>(() => ports.runtime.current());
	useEffect(() => ports.runtime.subscribe(setStatus), [ports.runtime]);

	return (
		// 宿主把插件页铺满且不替它滚动（外层 overflow-hidden、插件根是 display: contents），滚动容器得自己给。
		<div className="min-h-0 flex-1 overflow-y-auto" data-testid="browser-console">
			<div className="mx-auto flex w-full max-w-2xl flex-col gap-2 px-6 pt-10 pb-5">
				<div className="mb-4">
					<h1 className="text-[15px] font-semibold text-foreground">{t("console.title")}</h1>
					<p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{t("hero.tagline")}</p>
					<p className="mt-1 text-[12px] text-muted-foreground">{t("hero.runtimeLicense")}</p>
				</div>

				<RuntimeSection
					status={status}
					onInstallRuntime={() => void ports.runtime.installRuntime()}
					onInstallBrowser={() => void ports.runtime.installBrowser()}
					onRecheck={() => void ports.runtime.refresh()}
				/>

				<CapabilitiesSection />
				<PromptsSection />
				<ComparisonSection />
				<CliSection />

				<div className="flex flex-col gap-1 px-4 text-[12px] leading-relaxed text-muted-foreground">
					<p>{t("guide.newSession")}</p>
					<p>{t("footer.credit")}</p>
				</div>
			</div>
		</div>
	);
}
