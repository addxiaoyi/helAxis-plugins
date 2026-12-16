# helAxis Plugins

本仓维护 helAxis Desktop 的 Preset、外置插件和候选扩展源代码。本仓通过固定 Git 子模块提交集成到 [`helAxis`](https://github.com/addxiaoyi/helAxis) 的 `packages/plugins/`。

## 仓库边界

- `presets/`、`externals/` 和 `pending/` 分别保存桌面内置扩展、可安装插件和待评估候选源代码。
- `marketplace.json` 保存官方插件目录元数据；`tenants.json` 保存系统 Preset 选择数据。这些文件由 helAxis Desktop 集成消费。
- Plugin SDK、Vite 工具、CLI、桌面加载/构建代码和主 workspace 配置属于 helAxis 核心仓库，不属于本仓。
- 插件使用 `workspace:*` 及 helAxis 的其他 workspace 包。本仓当前作为 helAxis 内的子模块构建和测试；独立克隆本仓无法解析这些 workspace 依赖。

## 在 helAxis 中构建

先初始化 Git 子模块，再由核心仓统一安装依赖和构建：

```bash
git clone --recurse-submodules https://github.com/addxiaoyi/helAxis.git
cd helAxis
bun install
cd apps/desktop
bun run build:presets
```

外置插件从已初始化子模块内执行包脚本，例如：

```bash
cd packages/plugins/externals/<plugin-id>
bun run build
```

常规安装、构建与验证以 helAxis 根目录脚本和该仓 [`AGENTS.md`](AGENTS.md) 为准。插件包依赖核心 workspace 的安装脚本，不将上面的包级命令视为独立仓库构建支持。

## 贡献与提交

插件实现、Preset、目录元数据及专属资源的改动提交到本仓，并在核心仓通过子模块指针更新集成。SDK、CLI、构建工具、Desktop 插件加载器、Preset staging 和 marketplace 消费端的改动提交到 helAxis；跨仓改动应协调两个 PR 的提交顺序。

请保留每个插件的 `LICENSE`、`NOTICE`、上游来源及 manifest/ability 作者字段。`pending/` 中 `vetta-theme-pack` 虽有官方 marketplace 上游记录，但其主题 palette 的独立来源和许可仍待审；保持待评估状态，不将其标记为已核准或独创内容。服务归档不是通用构建缓存；重打包时须保留其依赖方附带的许可证和 NOTICE。

## 许可

根 [`LICENSE-marketplace`](LICENSE-marketplace) 对应 Vetta 官方 Marketplace 源项目 MIT 许可证，并不是所有插件、服务归档或目录素材的统一许可。发布或再分发单个插件前，应检查其本地许可证、第三方 NOTICE、marketplace metadata 和上游说明；当前可追溯的归属记录见相关插件目录和 `presets/vetta-ui-design/catalog/THIRD-PARTY-NOTICES.md`。
