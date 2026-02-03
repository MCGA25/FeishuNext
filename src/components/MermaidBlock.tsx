"use client";

import { useEffect, useMemo, useState } from "react";
import mermaid from "mermaid";

type Props = {
  code: string;
};

export function MermaidBlock({ code }: Props) {
  const [svg, setSvg] = useState<string>("");
  const id = useMemo(
    () => `mmd-${Math.random().toString(16).slice(2)}`,
    [],
  );

  useEffect(() => {
    mermaid.initialize({ startOnLoad: false, theme: "default" });
    let canceled = false;
    (async () => {
      try {
        const { svg } = await mermaid.render(id, code);
        if (!canceled) setSvg(svg);
      } catch {
        if (!canceled) setSvg("");
      }
    })();
    return () => {
      canceled = true;
    };
  }, [code, id]);

  if (!svg) {
    return (
      <div className="feishu-mermaid-error">
        Mermaid 渲染失败（请检查语法）。
      </div>
    );
  }

  return (
    <div
      className="feishu-mermaid"
      // mermaid 返回的 SVG 是受控输出；如果你担心 XSS，可改为服务端渲染/白名单。
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

