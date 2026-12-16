# Plugin repository guide

This checkout is the source submodule mounted at `helAxis/packages/plugins/`.
Plugin packages use the helAxis monorepo workspace for their SDK, Vite plugin,
UI libraries, toolchain and shared quality scripts. Their supported install,
build and test environment is the containing helAxis workspace; an isolated
checkout of this repository cannot resolve those workspace dependencies.

## Ownership

- `presets/<id>/` contains Desktop-bundled system plugins.
- `externals/<id>/` contains installable marketplace plugin source.
- `pending/<id>/` contains candidate source that is not in the current default
  workspace/build set. Preserve its pending status and any attribution terms.
- `marketplace.json` and `tenants.json` are plugin-directory and tenant-selection
  inputs consumed by helAxis Desktop. Desktop build and release integration live
  in the helAxis repository.
- `plugin-sdk`, `plugin-vite`, `plugin-cli`, core workspace configuration, the
  Desktop plugin runtime and staging tools are owned by helAxis.

## Contribution workflow

Change plugin source, catalog data or plugin-owned assets here. Submit the
result to this repository, then update the helAxis `packages/plugins`
submodule pointer in a coordinated core PR. Changes to public APIs, build tools,
Desktop loading and staging, workspace dependency mapping or release contracts
belong to the core repository and may require matching changes in both PRs.

Use the core root's Bun scripts for dependency installation, package build,
checks and tests. Initialize the submodule before installing dependencies.
Plugin-specific `package.json` scripts assume this integrated workspace and do
not imply support for an isolated install.

## Attribution and redistribution

Keep each upstream license and attribution with the code or runtime it covers.
Do not replace the marketplace MIT notice with plugin-specific copyrights, or
present integration code as the author of an upstream runtime. Preserve all
license files and dependency notices in service archives and their distributed
plugin packages. For catalog-derived assets, retain source URLs, attribution,
adaptation notes and the applicable license in user-facing output.

Keep `pending/` entries out of default production selection until their source,
license, attribution and integration readiness have been reviewed. In
particular, `vetta-theme-pack` remains a candidate: the official marketplace
repository records it, while the provenance and licensing for its theme
palettes remain unverified.
