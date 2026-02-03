import { env } from "@/lib/env";
import { listBitableRecords } from "@/lib/feishu/bitable";

export type BlogPost = {
  id: string;
  title: string;
  summary?: string;
  url?: string;
  docToken?: string;
  date?: string;
  tags?: string[];
};

export type Project = {
  id: string;
  name: string;
  description?: string;
  url?: string;
  tags?: string[];
};

// 约定字段名（你可以在多维表格里按这个建列，或在这里改映射）
type BlogFields = {
  Title?: string;
  Summary?: string;
  Url?: string;
  DocToken?: string;
  Date?: string;
  Tags?: string[] | string;
};

type ProjectFields = {
  Name?: string;
  Description?: string;
  Url?: string;
  Tags?: string[] | string;
};

function normalizeTags(value: unknown): string[] | undefined {
  if (!value) return undefined;
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === "string") {
    return value
      .split(/[,，、]/g)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return undefined;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const records = await listBitableRecords<BlogFields>(
    env.FEISHU_BLOG_BITABLE_APP_TOKEN,
    env.FEISHU_BLOG_BITABLE_TABLE_ID,
  );

  if (records.length === 0) {
    // 无配置时给示例，便于 UI/路由先跑通
    return [
      {
        id: "demo-1",
        title: "示例文章：如何用飞书驱动个人网站",
        summary: "用飞书文档写内容，用多维表格做列表，网站自动同步。",
        docToken: "",
        date: "2026-02-02",
        tags: ["feishu", "nextjs"],
      },
    ];
  }

  return records
    .map((r) => ({
      id: r.record_id,
      title: r.fields.Title ?? "未命名",
      summary: r.fields.Summary,
      url: r.fields.Url,
      docToken: r.fields.DocToken,
      date: r.fields.Date,
      tags: normalizeTags(r.fields.Tags),
    }))
    .sort((a, b) => String(b.date ?? "").localeCompare(String(a.date ?? "")));
}

export async function getBlogPostById(id: string): Promise<BlogPost | null> {
  const posts = await getBlogPosts();
  return posts.find((p) => p.id === id) ?? null;
}

export async function searchBlogPosts(query: string): Promise<BlogPost[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const posts = await getBlogPosts();
  return posts
    .filter((p) => {
      const hay = [
        p.title,
        p.summary ?? "",
        (p.tags ?? []).join(" "),
        p.date ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    })
    .slice(0, 50);
}

export async function getProjects(): Promise<Project[]> {
  const records = await listBitableRecords<ProjectFields>(
    env.FEISHU_PROJECTS_BITABLE_APP_TOKEN,
    env.FEISHU_PROJECTS_BITABLE_TABLE_ID,
  );

  if (records.length === 0) {
    return [
      {
        id: "demo-1",
        name: "示例项目：飞书个人站点",
        description: "Next.js + 飞书文档 + 多维表格",
        url: "https://nextjs.org/",
        tags: ["nextjs", "feishu"],
      },
    ];
  }

  return records.map((r) => ({
    id: r.record_id,
    name: r.fields.Name ?? "未命名项目",
    description: r.fields.Description,
    url: r.fields.Url,
    tags: normalizeTags(r.fields.Tags),
  }));
}

