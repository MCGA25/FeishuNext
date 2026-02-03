// 注意：feishu-docx 的 package.json 设置了 "module": "src/index.ts"
// Turbopack 在构建时会优先解析到 TS 源码导致报错，因此这里显式引用 dist 产物。
import { MarkdownRenderer } from "feishu-docx/dist/index.js";

export type FeishuDocMarkdown = {
  markdown: string;
  fileTokens: Record<string, { token: string; type?: string }>;
};

/**
 * 将飞书 docx raw_content(JSON 字符串)转换为 Markdown。
 * 借助社区库 feishu-docx：更快达到类似 NotionNext 的阅读体验。
 */
export function docRawContentToMarkdown(rawContentJson: string): FeishuDocMarkdown {
  const renderer = new MarkdownRenderer(rawContentJson as any);
  const markdown = renderer.parse();
  const fileTokens = (renderer as any).fileTokens ?? {};
  return { markdown, fileTokens };
}

