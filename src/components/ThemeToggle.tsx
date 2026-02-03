"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  if (theme === "system") {
    root.classList.remove("dark");
    return;
  }
  root.classList.toggle("dark", theme === "dark");
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => {
    const saved = (localStorage.getItem("theme") as Theme | null) ?? "system";
    setTheme(saved);
    applyTheme(saved);

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (saved === "system") applyTheme("system");
    };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  function onSelect(next: Theme) {
    setTheme(next);
    localStorage.setItem("theme", next);
    applyTheme(next);
  }

  return (
    <div className="feishu-theme-toggle" role="group" aria-label="主题切换">
      {(["system", "light", "dark"] as const).map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => onSelect(t)}
          className={`feishu-theme-btn ${theme === t ? "is-active" : ""}`}
        >
          {t === "system" ? "跟随" : t === "light" ? "明亮" : "暗黑"}
        </button>
      ))}
    </div>
  );
}

