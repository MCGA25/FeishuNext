import { env, hasFeishuCredentials } from "@/lib/env";
import { feishuFetch } from "@/lib/feishu/client";

type FeishuDocRawContentResponse = {
  code: number;
  msg: string;
  data: {
    content: string; // JSON string
  };
};

/**
 * 获取飞书文档“原始内容”（JSON 字符串）。
 * 说明：飞书文档有多种内容格式/接口，这里先用 raw content 做“可跑通”的最小闭环。
 * 后续如果你希望渲染更漂亮，可以再把 JSON -> 富文本/markdown 的渲染细化。
 */
export async function getDocRawContent(docToken: string): Promise<string> {
  if (!hasFeishuCredentials() || !docToken) {
    return JSON.stringify(
      {
        tip: "尚未配置飞书环境变量或 docToken，当前为示例数据。",
        docToken,
        howTo: "配置 FEISHU_APP_ID/FEISHU_APP_SECRET/FEISHU_ABOUT_DOC_TOKEN 后即可拉取真实数据。",
      },
      null,
      2,
    );
  }

  const json = await feishuFetch<FeishuDocRawContentResponse>(
    `/open-apis/docx/v1/documents/${encodeURIComponent(docToken)}/raw_content`,
    {
      method: "GET",
      // ISR：减少重复请求、提升页面体验（按需调大/调小）
      next: { revalidate: 60, tags: [`feishu-doc:${docToken}`] } as any,
      cache: "force-cache",
    },
  );

  return json.data.content;
}

export async function getAboutDocRawContent(): Promise<string> {
  return getDocRawContent(env.FEISHU_ABOUT_DOC_TOKEN);
}

