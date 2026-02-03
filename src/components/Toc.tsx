import Link from "next/link";
import type { TocItem } from "@/lib/markdown/toc";

type Props = {
  items: TocItem[];
};

export function Toc({ items }: Props) {
  if (!items.length) return null;
  return (
    <aside className="feishu-toc">
      <div className="feishu-toc-title">目录</div>
      <nav className="feishu-toc-nav">
        {items.map((it) => (
          <Link
            key={it.id}
            href={`#${it.id}`}
            className={`feishu-toc-item feishu-toc-depth-${it.depth}`}
          >
            {it.text}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

