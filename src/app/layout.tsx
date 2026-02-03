import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/SiteNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "我的个人站点",
    template: "%s · 我的个人站点",
  },
  description: "基于飞书文档与多维表格驱动的个人网站",
  keywords: ["个人网站", "飞书", "Next.js", "技术博客", "项目展示"],
  authors: [{ name: "个人站点" }],
  creator: "个人站点",
  publisher: "个人站点",
  alternates: {
    canonical: "https://your-domain.com",
  },
  openGraph: {
    title: "我的个人站点",
    description: "基于飞书文档与多维表格驱动的个人网站",
    type: "website",
    siteName: "我的个人站点",
  },
  twitter: {
    title: "我的个人站点",
    description: "基于飞书文档与多维表格驱动的个人网站",
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.ico" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="robots" content="index, follow" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-50 text-zinc-950`}
      >
        <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4">
          <header className="py-6">
            <SiteNav />
          </header>
          <main className="flex-1 pb-16">{children}</main>
          <footer className="border-t border-zinc-200 py-8 text-sm text-zinc-500">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <span>© {new Date().getFullYear()} 我的个人站点</span>
              <span>内容来自飞书文档 / 多维表格</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
