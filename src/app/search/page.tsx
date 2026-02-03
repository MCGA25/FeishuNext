import Link from "next/link";
import { searchBlogPosts } from "@/lib/content";

export const metadata = {
  title: "搜索",
};

export default async function SearchPage(props: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await props.searchParams;
  const query = (q ?? "").toString();
  const results = query ? await searchBlogPosts(query) : [];

  return (
    <section className="py-6">
      <h1 className="text-2xl font-semibold tracking-tight">搜索</h1>
      <p className="mt-2 text-sm text-zinc-600">
        先做一个 NotionNext 常见的站内搜索入口：按标题/摘要/标签匹配。
      </p>

      <form className="mt-6" action="/search" method="get">
        <div className="flex gap-2">
          <input
            name="q"
            defaultValue={query}
            placeholder="搜索文章…"
            className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-zinc-200"
          />
          <button
            type="submit"
            className="rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
          >
            搜索
          </button>
        </div>
      </form>

      {query ? (
        <div className="mt-6">
          <div className="text-sm text-zinc-600">
            关键词 <span className="font-medium text-zinc-900">{query}</span>{" "}
            ，找到 {results.length} 条结果
          </div>
          <ul className="mt-4 space-y-3">
            {results.map((p) => (
              <li
                key={p.id}
                className="rounded-xl border border-zinc-200 bg-white p-4 hover:bg-zinc-50"
              >
                <Link
                  href={`/blog/${encodeURIComponent(p.id)}`}
                  className="text-base font-medium text-zinc-950 hover:underline"
                >
                  {p.title}
                </Link>
                {p.summary ? (
                  <p className="mt-1 text-sm leading-6 text-zinc-700">
                    {p.summary}
                  </p>
                ) : null}
                {p.tags?.length ? (
                  <div className="mt-2 flex flex-wrap gap-2">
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
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="mt-6 text-sm text-zinc-600">
          输入关键词开始搜索。
        </div>
      )}

      <div className="mt-8 text-sm text-zinc-600">
        <Link className="hover:underline" href="/">
          ← 返回首页
        </Link>
      </div>
    </section>
  );
}

