# helAxis Plugins

helAxis 自有插件与扩展的私有源码仓库，用于管理插件实现、开发资料与扩展目录。

## 仓库职责

计划迁入本仓库的内容包括自有插件源码、清单、资源、插件专属文档，以及扩展目录或市场元数据。helAxis 桌面宿主与核心平台由 [`helAxis`](https://github.com/addxiaoyi/helAxis) 仓库维护；共享插件 SDK、CLI、构建工具、系统 Preset 和生成制品的归属，将在迁移方案中逐项确认。

## 建议结构

```text
plugins/
  <plugin-id>/
    plugin.json
    package.json
    src/
    README.md
    LICENSE
```

具体目录会随迁移后的构建与分发方式确定。每个插件应说明版本、构建方式、兼容范围、运行时依赖和内容来源。

## 当前状态

仓库已创建并初始化 README，helvetta 中的插件源码尚未迁入。迁移完成前，请继续在现有 [helvetta 仓库](https://github.com/addxiaoyi/helvetta) 中查看插件源码和开发说明；本仓库暂不提供可执行的构建步骤。

## 迁移要求

仅迁入原创内容或已获明确再分发授权的内容。迁移前逐项核对作者、贡献授权、第三方依赖、许可证与 NOTICE，并保留必要的版权和来源说明。改名或转为私有仓库本身不会转移原作者著作权或免除许可义务。