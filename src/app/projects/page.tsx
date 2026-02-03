import Link from "next/link";
import { getProjects } from "@/lib/content";

export const metadata = {
  title: "项目",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="py-6">
      <h1 className="text-2xl font-semibold tracking-tight">项目</h1>
      <p className="mt-2 text-sm text-zinc-600">
        列表来自飞书多维表格（无配置时显示示例数据）。
      </p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {projects.map((p) => (
          <li
            key={p.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 hover:bg-zinc-50"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-start justify-between gap-3">
                {p.url ? (
                  <a
                    className="text-base font-medium text-zinc-950 hover:underline"
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {p.name}
                  </a>
                ) : (
                  <span className="text-base font-medium text-zinc-950">
                    {p.name}
                  </span>
                )}
              </div>
              {p.description ? (
                <p className="text-sm leading-6 text-zinc-700">
                  {p.description}
                </p>
              ) : null}
              {p.tags?.length ? (
                <div className="flex flex-wrap gap-2">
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

