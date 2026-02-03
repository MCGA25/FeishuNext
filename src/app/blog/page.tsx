import Link from "next/link";
import { getBlogPosts } from "@/lib/content";

export const metadata = {
  title: "文章",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <section className="py-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">文章</h1>
          <p className="mt-2 text-sm text-zinc-600">
            列表来自飞书多维表格（无配置时显示示例数据）。
          </p>
        </div>
      </div>

      <ul className="mt-6 space-y-3">
        {posts.map((p) => (
          <li
            key={p.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 hover:bg-zinc-50"
          >
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Link
                  className="text-base font-medium text-zinc-950 hover:underline"
                  href={`/blog/${encodeURIComponent(p.id)}`}
                >
                  {p.title}
                </Link>
                {p.date ? (
                  <span className="text-xs text-zinc-500">{p.date}</span>
                ) : null}
              </div>
              {p.summary ? (
                <p className="text-sm leading-6 text-zinc-700">{p.summary}</p>
              ) : null}
              {p.tags?.length ? (
                <div className="mt-1 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              ) : null}
              {p.url ? (
                <div className="mt-2">
                  <a
                    className="text-xs text-zinc-500 hover:underline"
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    相关链接（外链）
                  </a>
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 text-sm text-zinc-600">
        <Link className="hover:underline" href="/">
          ← 返回首页
        </Link>
      </div>
    </section>
  );
}

