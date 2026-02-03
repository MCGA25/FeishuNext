import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { CodeBlock } from "@/components/CodeBlock";
import { ImageLightbox } from "@/components/ImageLightbox";
import { MermaidBlock } from "@/components/MermaidBlock";

type Props = {
  markdown: string;
  fileTokens?: Record<string, { token: string; type?: string }>;
};

function resolveMediaSrc(
  src: unknown,
  fileTokens?: Record<string, { token: string; type?: string }>,
) {
  if (!src) return undefined;
  if (typeof src !== "string") return undefined;

  // 常见情况：src 直接就是 token
  if (fileTokens?.[src]?.token) return `/api/feishu/media/${fileTokens[src].token}`;

  // 兼容一些库输出的 scheme：feishu://<token> 或 lark://<token>
  const m = src.match(/^(?:feishu|lark):\/\/(.+)$/i);
  if (m?.[1]) return `/api/feishu/media/${m[1]}`;

  return src;
}

export function MarkdownArticle({ markdown, fileTokens }: Props) {
  return (
    <article className="feishu-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: "wrap" }],
          rehypeHighlight,
        ]}
        components={{
          a: (props) => (
            <a
              {...props}
              target="_blank"
              rel="noreferrer"
              className={`feishu-a ${props.className ?? ""}`}
            />
          ),
          img: ({ src, alt, ...rest }) => {
            const finalSrc = resolveMediaSrc(src, fileTokens);
            if (!finalSrc) return null;
            return <ImageLightbox src={finalSrc} alt={alt ?? ""} />;
          },
          pre: ({ children }) => <>{children}</>,
          code: ({ className, children, ...rest }) => {
            const isBlock = String(className ?? "").includes("language-");
            if (isBlock) {
              const lang =
                String(className ?? "").match(/language-([\w-]+)/i)?.[1]?.toLowerCase() ??
                "";
              if (lang === "mermaid") {
                return <MermaidBlock code={String(children ?? "")} />;
              }
              return (
                <CodeBlock className={className}>
                  {String(children ?? "")}
                </CodeBlock>
              );
            }
            return (
              <code {...rest} className="feishu-code">
                {children}
              </code>
            );
          },
          blockquote: ({ children, ...rest }) => (
            <blockquote {...rest} className="feishu-blockquote">
              {children}
            </blockquote>
          ),
          table: ({ children, ...rest }) => (
            <div className="feishu-table-wrap">
              <table {...rest} className="feishu-table">
                {children}
              </table>
            </div>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </article>
  );
}

