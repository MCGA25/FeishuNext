import Link from "next/link";

export default function Home() {
  return (
    <section className="py-10">
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          用飞书驱动的个人网站
        </h1>
        <p className="max-w-2xl text-base leading-7 text-zinc-700">
          页面内容来自飞书文档，列表/项目/文章元数据来自飞书多维表格。你只需要维护飞书，
          网站会自动同步更新。
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
          >
            查看关于
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
          >
            浏览文章
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
          >
            查看项目
          </Link>
        </div>
      </div>
    </section>
  );
}
