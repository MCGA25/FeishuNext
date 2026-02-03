import { env, hasFeishuCredentials } from "@/lib/env";

type FeishuTokenResponse = {
  code: number;
  msg: string;
  tenant_access_token?: string;
  expire?: number;
};

let cachedToken: { token: string; expiresAtMs: number } | null = null;

async function getTenantAccessToken(): Promise<string> {
  if (!hasFeishuCredentials()) {
    throw new Error(
      "缺少飞书鉴权环境变量：FEISHU_APP_ID / FEISHU_APP_SECRET",
    );
  }

  const now = Date.now();
  if (cachedToken && cachedToken.expiresAtMs - now > 60_000) {
    return cachedToken.token;
  }

  const res = await fetch(
    "https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal",
    {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        app_id: env.FEISHU_APP_ID,
        app_secret: env.FEISHU_APP_SECRET,
      }),
      cache: "no-store",
    },
  );

  const json = (await res.json()) as FeishuTokenResponse;
  if (!res.ok || json.code !== 0 || !json.tenant_access_token || !json.expire) {
    throw new Error(
      `获取 tenant_access_token 失败: http=${res.status} code=${json.code} msg=${json.msg}`,
    );
  }

  cachedToken = {
    token: json.tenant_access_token,
    expiresAtMs: now + json.expire * 1000,
  };
  return cachedToken.token;
}

export async function feishuFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const token = await getTenantAccessToken();
  const url = path.startsWith("http")
    ? path
    : `https://open.feishu.cn${path.startsWith("/") ? "" : "/"}${path}`;

  const res = await fetch(url, {
    ...init,
    headers: {
      ...(init?.headers ?? {}),
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json; charset=utf-8",
    },
    // 默认不缓存；如需要 ISR/缓存，由调用方显式传 cache/next
    cache: init?.cache ?? "no-store",
    next: (init as any)?.next,
  });

  const json = (await res.json()) as any;
  if (!res.ok || json?.code !== 0) {
    throw new Error(
      `飞书 API 失败: ${path} http=${res.status} code=${json?.code} msg=${json?.msg}`,
    );
  }
  return json as T;
}

