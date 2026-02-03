import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack 构建时优先解析 package.json 的 "module" 字段；
  // feishu-docx 将其指向 TS 源码（src/index.ts），会导致构建失败。
  // 这里强制把 feishu-docx 指向 dist 产物（同时覆盖其嵌套依赖 feishu-docx@0.1.3）。
  turbopack: {
    resolveAlias: {
      "feishu-docx": "feishu-docx/dist/index.js",
    },
  },
};

export default nextConfig;
