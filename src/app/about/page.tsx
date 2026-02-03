import { env } from "@/lib/env";
import { FeishuDoc } from "@/components/FeishuDoc";

export const metadata = {
  title: "关于",
};

export default async function AboutPage() {
  return (
    <section className="py-6">
      <h1 className="text-2xl font-semibold tracking-tight">关于</h1>
      <p className="mt-2 text-sm text-zinc-600">
        内容来自飞书文档（docx）。支持表格、代码块、列表等基础排版。
      </p>

      <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-5">
        {env.FEISHU_ABOUT_DOC_TOKEN ? (
          <FeishuDoc docToken={env.FEISHU_ABOUT_DOC_TOKEN} />
        ) : (
          <p className="text-sm leading-6 text-zinc-700">
            请先配置环境变量 <code>FEISHU_ABOUT_DOC_TOKEN</code>。
          </p>
        )}
      </div>
    </section>
  );
}

