# Xiaohongshu Accounts

This Vetta marketplace integration adapts [xpzouying/xiaohongshu-mcp](https://github.com/xpzouying/xiaohongshu-mcp) version `v2.5.0` as a local service. The plugin retains its marketplace author attribution. The upstream runtime is Copyright (c) 2025 xpzouying under Apache-2.0; runtime and integration code have separate provenance and licenses.

The bundled `service/xiaohongshu-service.zip` archive contains `playwright-core` and the original bundled dependency license notices. Keep those notices intact when rebuilding or distributing the archive.

The adjacent `LICENSE` file contains the upstream `xiaohongshu-mcp` Apache-2.0 license text. The same full license is included in `service/LICENSE-xiaohongshu-mcp` and emitted into `dist/assets/` for distribution with the plugin archive. The service ZIP keeps each bundled dependency's original LICENSE, NOTICE and third-party notices intact; rebuilding or replacing that runtime requires preserving them.
