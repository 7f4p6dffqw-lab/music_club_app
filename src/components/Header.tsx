"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/",        label: "記録",     icon: "♩" },
  { href: "/history", label: "履歴",     icon: "≡" },
  { href: "/bands",   label: "バンド",   icon: "♪" },
  { href: "/members", label: "部員",     icon: "♯" },
];

export default function Header() {
  const path = usePathname();

  return (
    <header
      style={{ borderBottom: "1px solid var(--border)", background: "var(--card)" }}
      className="sticky top-0 z-50"
    >
      {/* ロゴ */}
      <div className="max-w-md mx-auto px-4 pt-4 pb-2 flex items-center gap-2">
        <span style={{ color: "var(--accent)" }} className="text-xl">𝄞</span>
        <span className="font-bold tracking-wide" style={{ color: "var(--fg)" }}>
          Music Club
        </span>
      </div>

      {/* ナビゲーション */}
      <nav className="max-w-md mx-auto px-2 pb-0 flex">
        {NAV.map(({ href, label, icon }) => {
          const active = path === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex-1 flex flex-col items-center py-2 text-xs transition-colors"
              style={{
                color: active ? "var(--accent-light)" : "var(--muted)",
                borderBottom: active
                  ? "2px solid var(--accent)"
                  : "2px solid transparent",
              }}
            >
              <span className="text-base mb-0.5">{icon}</span>
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
