import { hasFeishuCredentials } from "@/lib/env";
import { feishuFetch } from "@/lib/feishu/client";

export type BitableRecord<TFields extends Record<string, any>> = {
  record_id: string;
  fields: TFields;
};

type BitableListRecordsResponse<TFields extends Record<string, any>> = {
  code: number;
  msg: string;
  data: {
    has_more: boolean;
    page_token?: string;
    total?: number;
    items: Array<BitableRecord<TFields>>;
  };
};

// 缓存接口
type BitableCacheItem<TFields extends Record<string, any>> = {
  data: Array<BitableRecord<TFields>>;
  timestamp: number;
};

// 缓存存储
const bitableCache = new Map<string, BitableCacheItem<any>>();
// 缓存过期时间（默认 5 分钟）
const CACHE_EXPIRY_MS = 5 * 60 * 1000;

/**
 * 生成缓存键
 */
function getCacheKey(appToken: string, tableId: string): string {
  return `bitable:${appToken}:${tableId}`;
}

/**
 * 从缓存获取数据
 */
function getFromCache<TFields extends Record<string, any>>(
  appToken: string,
  tableId: string,
): Array<BitableRecord<TFields>> | null {
  const key = getCacheKey(appToken, tableId);
  const item = bitableCache.get(key);
  if (!item) return null;
  
  // 检查缓存是否过期
  if (Date.now() - item.timestamp > CACHE_EXPIRY_MS) {
    bitableCache.delete(key);
    return null;
  }
  
  return item.data;
}

/**
 * 设置缓存数据
 */
function setToCache<TFields extends Record<string, any>>(
  appToken: string,
  tableId: string,
  data: Array<BitableRecord<TFields>>,
): void {
  const key = getCacheKey(appToken, tableId);
  bitableCache.set(key, {
    data,
    timestamp: Date.now(),
  });
}

export async function listBitableRecords<TFields extends Record<string, any>>(
  appToken: string,
  tableId: string,
  options?: {
    pageSize?: number;
    forceRefresh?: boolean;
  },
): Promise<Array<BitableRecord<TFields>>> {
  if (!hasFeishuCredentials() || !appToken || !tableId) {
    return [];
  }

  // 尝试从缓存获取数据
  if (!options?.forceRefresh) {
    const cachedData = getFromCache<TFields>(appToken, tableId);
    if (cachedData) {
      return cachedData;
    }
  }

  const pageSize = Math.min(Math.max(options?.pageSize ?? 50, 1), 500);
  const all: Array<BitableRecord<TFields>> = [];
  let pageToken: string | undefined;

  // 按分页拉取全部 records（适合个人站点小数据量）
  for (let i = 0; i < 50; i++) {
    const url =
      `/open-apis/bitable/v1/apps/${encodeURIComponent(appToken)}` +
      `/tables/${encodeURIComponent(tableId)}/records` +
      `?page_size=${pageSize}` +
      (pageToken ? `&page_token=${encodeURIComponent(pageToken)}` : "");

    const json = await feishuFetch<BitableListRecordsResponse<TFields>>(url, {
      method: "GET",
      // 使用缓存策略，减少 API 调用
      cache: "force-cache",
      next: {
        revalidate: 300, // 5 分钟
      },
    });

    all.push(...json.data.items);
    if (!json.data.has_more) break;
    pageToken = json.data.page_token;
    if (!pageToken) break;
  }

  // 设置缓存
  setToCache(appToken, tableId, all);

  return all;
}

