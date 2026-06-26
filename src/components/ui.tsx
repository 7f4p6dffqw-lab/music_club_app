import { ReactNode } from "react";

// ─── Card ──────────────────────────────────────
export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl p-4 mb-3 ${className}`}
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      {children}
    </div>
  );
}

// ─── SectionTitle ──────────────────────────────
export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold mb-2 tracking-widest uppercase"
       style={{ color: "var(--accent-light)" }}>
      {children}
    </p>
  );
}

// ─── PageTitle ─────────────────────────────────
export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="text-2xl font-bold mb-5" style={{ color: "var(--fg)" }}>
      {children}
    </h1>
  );
}

// ─── Button ────────────────────────────────────
export function Button({
  children,
  onClick,
  variant = "primary",
  className = "",
  disabled = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "danger" | "ghost";
  className?: string;
  disabled?: boolean;
}) {
  const styles = {
    primary: { background: "var(--accent)", color: "#fff" },
    danger:  { background: "transparent", color: "#f87171", border: "1px solid #f87171" },
    ghost:   { background: "transparent", color: "var(--fg-sub)" },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-80 disabled:opacity-40 ${className}`}
      style={styles[variant]}
    >
      {children}
    </button>
  );
}

// ─── Input ─────────────────────────────────────
export function Input({
  value,
  onChange,
  placeholder,
  className = "",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full px-3 py-2 rounded-lg text-sm outline-none ${className}`}
      style={{
        background: "var(--elevated)",
        border: "1px solid var(--border)",
        color: "var(--fg)",
      }}
    />
  );
}

// ─── Select ────────────────────────────────────
export function Select({
  value,
  onChange,
  children,
  className = "",
}: {
  value: string;
  onChange: (v: string) => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`px-3 py-2 rounded-lg text-sm outline-none ${className}`}
      style={{
        background: "var(--elevated)",
        border: "1px solid var(--border)",
        color: "var(--fg)",
      }}
    >
      {children}
    </select>
  );
}

// ─── MemberGroup (details/summary) ─────────────
export function MemberGroup({
  grade,
  children,
  defaultOpen = false,
}: {
  grade: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details open={defaultOpen} className="mb-2 group">
      <summary
        className="flex items-center justify-between cursor-pointer px-2 py-1.5 rounded-lg select-none"
        style={{ color: "var(--fg-sub)" }}
      >
        <span className="text-xs font-bold tracking-widest uppercase">
          {grade}年
        </span>
        <span className="text-xs group-open:rotate-180 transition-transform inline-block">▾</span>
      </summary>
      <div className="mt-1 ml-2 space-y-1">{children}</div>
    </details>
  );
}

// ─── CheckRow ──────────────────────────────────
export function CheckRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label
      className="flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-pointer transition-colors"
      style={{
        background: checked ? "var(--accent-dim, #3d3680)" : "transparent",
        color: checked ? "var(--accent-light)" : "var(--fg-sub)",
      }}
    >
      <input type="checkbox" checked={checked} onChange={onChange} className="hidden" />
      <span
        className="w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center text-xs"
        style={{
          borderColor: checked ? "var(--accent)" : "var(--border)",
          background: checked ? "var(--accent)" : "transparent",
        }}
      >
        {checked && "✓"}
      </span>
      <span className="text-sm">{label}</span>
    </label>
  );
}

// ─── RadioRow ──────────────────────────────────
export function RadioRow({
  label,
  checked,
  onChange,
  name,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
  name?: string;
}) {
  return (
    <label
      className="flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-pointer transition-colors"
      style={{
        background: checked ? "var(--accent-dim, #3d3680)" : "transparent",
        color: checked ? "var(--accent-light)" : "var(--fg-sub)",
      }}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} className="hidden" />
      <span
        className="w-4 h-4 rounded-full border flex-shrink-0"
        style={{
          borderColor: checked ? "var(--accent)" : "var(--border)",
          background: checked ? "var(--accent)" : "transparent",
          boxShadow: checked ? "inset 0 0 0 3px var(--card)" : "none",
        }}
      />
      <span className="text-sm">{label}</span>
    </label>
  );
}

// ─── EmptyState ────────────────────────────────
export function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-16" style={{ color: "var(--muted)" }}>
      <div className="text-4xl mb-3">𝄽</div>
      <p className="text-sm">{message}</p>
    </div>
  );
}
