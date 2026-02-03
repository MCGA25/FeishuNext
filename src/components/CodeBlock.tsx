"use client";

import { useMemo, useState } from "react";

function normalizeLang(className?: string) {
  if (!className) return "";
  const m = className.match(/language-([\w-]+)/i);
  return m?.[1]?.toLowerCase() ?? "";
}

type Props = {
  className?: string;
  children?: React.ReactNode;
};

export function CodeBlock({ className, children }: Props) {
  const lang = useMemo(() => normalizeLang(className), [className]);
  const [copied, setCopied] = useState(false);

  const text = useMemo(() => {
    if (typeof children === "string") return children;
    if (Array.isArray(children)) return children.join("");
    return "";
  }, [children]);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text.replace(/\n$/, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore
    }
  }

  return (
    <div className="feishu-codeblock">
      <div className="feishu-codeblock-bar">
        <span className="feishu-codeblock-lang">{lang || "text"}</span>
        <button
          type="button"
          onClick={onCopy}
          className="feishu-codeblock-copy"
        >
          {copied ? "已复制" : "复制"}
        </button>
      </div>
      <pre className="feishu-pre">
        <code className={`feishu-code ${className ?? ""}`.trim()}>{children}</code>
      </pre>
    </div>
  );
}

