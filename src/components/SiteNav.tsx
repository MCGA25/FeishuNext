import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems: Array<{ href: string; label: string }> = [
  { href: "/", label: "首页" },
  { href: "/about", label: "关于" },
  { href: "/blog", label: "文章" },
  { href: "/projects", label: "项目" },
  { href: "/search", label: "搜索" },
];

export function SiteNav() {
  return (
    <div className="flex items-center justify-between gap-4">
      <Link href="/" className="text-base font-semibold tracking-tight">
        我的个人站点
      </Link>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

