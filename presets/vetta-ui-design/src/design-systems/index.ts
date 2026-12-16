/**
 * 设计体系的公开入口。
 *
 * 目录和模板资源随插件打包，加载后注册到共享状态；加载状态由 `useCatalogState()` 提供。
 */
export { refreshDesignCatalog } from "./catalog-sync";
export { designSystemCategoryLabel, designSystemTagline } from "./labels";
export { parseRemoteCatalog } from "./remote-catalog";
export {
	type CatalogState,
	type CatalogStatus,
	catalogState,
	designSystemById,
	designSystems,
	markCatalogFailed,
	markCatalogLoading,
	resetDesignSystems,
	setDesignSystems,
	subscribeDesignSystems,
	useCatalogState,
	useDesignSystems,
} from "./registry";
export type { DesignSystem } from "./types";
