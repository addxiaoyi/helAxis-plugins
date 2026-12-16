# helAxis Proxy Bridge

The plugin adapts CLIProxyAPI account, model, image, and quota interfaces to helAxis.
It packages the fixed CLIProxyAPI runtime for the current desktop platform so first
launch and service installation work offline. Provider connections remain user-owned.

`runtime-lock.json` pins the core and Gemini CLI provider release assets, versions,
platform names, and license sources. `bun run build` prepares only the current
platform before building the federation package. `bun run prepare:runtime:all`
prepares all six supported platforms. Set `HELAXIS_RUNTIME_PLATFORMS` to a
comma-separated platform list for a multi-platform package.

Runtime source licenses and icon library license notices are included in the
plugin package. Keep those notices with the distributed plugin.
