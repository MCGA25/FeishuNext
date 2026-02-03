import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostById } from "@/lib/content";
import { FeishuDoc } from "@/components/FeishuDoc";

export async function generateMetadata(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const post = await getBlogPostById(id);
  if (!post) return { title: "文章不存在" };
  return { title: post.title };
}

export default async function BlogPostPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const post = await getBlogPostById(id);
  if (!post) notFound();

  return (
    <section className="py-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">{post.title}</h1>
        {post.summary ? (
          <p className="text-sm leading-6 text-zinc-700">{post.summary}</p>
        ) : null}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500">
          {post.date ? <span>{post.date}</span> : null}
          {post.tags?.length ? (
            <span>#{post.tags.join(" #")}</span>
          ) : null}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-4">
        {post.docToken ? (
          <FeishuDoc docToken={post.docToken} />
        ) : (
          <>
            <div className="text-sm font-medium text-zinc-900">
              未配置 DocToken
            </div>
            <p className="mt-1 text-sm leading-6 text-zinc-700">
              请在飞书多维表格里为该记录新增/填写字段 <code>DocToken</code>{" "}
              （docx 文档 token），即可在此页拉取并渲染内容。
            </p>
          </>
        )}
      </div>

      <div className="mt-8 flex flex-wrap gap-4 text-sm text-zinc-600">
        <Link className="hover:underline" href="/blog">
          ← 返回文章列表
        </Link>
        <Link className="hover:underline" href="/">
          返回首页
        </Link>
      </div>
    </section>
  );
}

