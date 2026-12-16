import { useEffect, useState } from "react";
import { DesignSystemPreview } from "../canvas/DesignSystemPreview";
import type { DesignSystem } from "../design-systems/types";
import { cachedStyleCover, styleCoverRef } from "./style-cover";

/**
 * 风格卡的静态预览：有封面用封面，没有（或还没取到、取失败）就是 token 色板。
 *
 * 底层永远铺着色板，封面图加载完才淡入盖上去——取图期间、封面缺失、请求失败，用户看到的
 * 都是一块有信息量的色板，而不是空白或裂图。封面只在卡片进入视口（留 400px 余量）后才取，
 * 风格墙一次不会为屏幕外的几十张卡发请求。
 */
export function StyleCover({ system }: { system: DesignSystem }) {
	const found = styleCoverRef(system);
	// 依赖用原始值：found 每次渲染都是新对象，直接放进依赖数组会让 effect 每次重跑。
	const url = found?.url ?? null;
	const bytes = found?.bytes ?? 0;
	const version = found?.version ?? "";
	const content = found?.content ?? null;
	const src = found ? cachedStyleCover(found) : null;
	/** 图片真的解码完成才淡入，避免在解码期间露出半截图。 */
	const [shown, setShown] = useState(false);

	useEffect(() => {
		setShown(false);
	}, [url, bytes, version, content]);

	return (
		// absolute inset-0：由调用方的相对定位容器决定尺寸，不依赖百分比高度（flex 子项里不可靠）。
		<div className="absolute inset-0 overflow-hidden">
			<DesignSystemPreview system={system} className="absolute inset-0" />
			{src ? (
				<img
					src={src}
					alt=""
					draggable={false}
					decoding="async"
					onLoad={() => setShown(true)}
					className="absolute inset-0 h-full w-full select-none object-cover object-top transition-opacity duration-300"
					style={{ opacity: shown ? 1 : 0 }}
				/>
			) : null}
		</div>
	);
}
