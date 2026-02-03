import { remark } from "remark";
import remarkParse from "remark-parse";
import { visit } from "unist-util-visit";

export type TocItem = {
  depth: 1 | 2 | 3 | 4 | 5 | 6;
  text: string;
  id: string;
};

function slugify(input: string) {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function extractToc(markdown: string): Promise<TocItem[]> {
  const tree = remark().use(remarkParse).parse(markdown);
  const items: TocItem[] = [];
  const used = new Map<string, number>();

  visit(tree, "heading", (node: any) => {
    const depth = node.depth as TocItem["depth"];
    if (depth < 1 || depth > 6) return;

    // 只取 h2/h3 做 TOC（接近 NotionNext 的体验）
    if (depth > 3) return;

    const text = (node.children ?? [])
      .filter((c: any) => c.type === "text" || c.type === "inlineCode")
      .map((c: any) => String(c.value ?? ""))
      .join("")
      .trim();
    if (!text) return;

    const base = slugify(text) || "section";
    const count = (used.get(base) ?? 0) + 1;
    used.set(base, count);
    const id = count === 1 ? base : `${base}-${count}`;

    items.push({ depth, text, id });
  });

  return items;
}

