import { hasFeishuCredentials } from "@/lib/env";
import { feishuFetch } from "@/lib/feishu/client";

type BatchGetTmpDownloadUrlResponse = {
  code: number;
  msg: string;
  data: {
    tmp_download_urls: Array<{
      file_token: string;
      tmp_download_url: string;
    }>;
  };
};

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ token: string }> },
) {
  const { token } = await ctx.params;
  if (!hasFeishuCredentials() || !token) {
    return new Response("Missing feishu credentials or token", { status: 404 });
  }

  // 获取临时下载链接（避免把 access_token 暴露给浏览器）
  const json = await feishuFetch<BatchGetTmpDownloadUrlResponse>(
    "/open-apis/drive/v1/medias/batch_get_tmp_download_url",
    {
      method: "POST",
      body: JSON.stringify({ file_tokens: [token] }),
      cache: "no-store",
    },
  );

  const url = json.data.tmp_download_urls?.[0]?.tmp_download_url;
  if (!url) return new Response("No download url", { status: 404 });

  return Response.redirect(url, 302);
}

