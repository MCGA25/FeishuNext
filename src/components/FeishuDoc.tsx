import { getDocRawContent } from "@/lib/feishu/doc";
import { docRawContentToMarkdown } from "@/lib/feishu/doc-markdown";
import { MarkdownArticle } from "@/components/MarkdownArticle";
import { extractToc } from "@/lib/markdown/toc";
import type { TocItem } from "@/lib/markdown/toc";

type Props = {
  docToken: string;
};

export async function FeishuDoc({ docToken }: Props) {
  const raw = await getDocRawContent(docToken);
  const { markdown, fileTokens } = docRawContentToMarkdown(raw);
  const toc = await extractToc(markdown);
  return (
    <div className="feishu-doc-layout">
      <div className="feishu-doc-main">
        <MarkdownArticle markdown={markdown} fileTokens={fileTokens} />
      </div>
      <div className="feishu-doc-aside">
        <TocServer items={toc} />
      </div>
    </div>
  );
}

function TocServer({ items }: { items: TocItem[] }) {
  // 避免循环依赖：Toc 是纯组件，可直接内联渲染
  if (!items.length) return null;
  return (
    <aside className="feishu-toc">
      <div className="feishu-toc-title">目录</div>
      <nav className="feishu-toc-nav">
        {items.map((it) => (
          <a
            key={it.id}
            href={`#${it.id}`}
            className={`feishu-toc-item feishu-toc-depth-${it.depth}`}
          >
            {it.text}
          </a>
        ))}
      </nav>
    </aside>
  );
}

