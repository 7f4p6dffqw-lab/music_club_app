// ─── 型定義 ───────────────────────────────────
export type Member = {
  id: string;
  name: string;
  grade: string; // "1" | "2" | ...
  class: string; // "1"-"4"（1年）/ "I" "E" "B" "M"（2年以上）/ 旧形式 "1-2"
};

export type Band = {
  id: string;
  name: string;
  leader: string;
  members: string[]; // formatName済み文字列
};

export type Attendance = {
  id: string;
  date: string;
  band: string;
  leader: string;
  others: string[]; // formatName済み文字列
  entryTime: string;
  exitTime: string;
  joinedAt: Date;
};

// ─── 定数 ────────────────────────────────────
export const GRADES = ["1", "2", "3", "4", "5"] as const;

export const CLASS_OPTIONS: Record<string, { value: string; label: string }[]> = {
  "1": [
    { value: "1", label: "1組" },
    { value: "2", label: "2組" },
    { value: "3", label: "3組" },
    { value: "4", label: "4組" },
  ],
  default: [
    { value: "I", label: "I" },
    { value: "E", label: "E" },
    { value: "B", label: "B" },
    { value: "M", label: "M" },
  ],
};

export const DEFAULT_CLASS: Record<string, string> = {
  "1": "1",
  default: "I",
};

export const ENTRY_TIMES = ["14:30", "15:00", "15:30", "16:00", "16:30", "17:00"] as const;
export const EXIT_TIMES  = ["15:00", "15:30", "16:00", "16:30", "17:00"] as const;

// ─── ユーティリティ ──────────────────────────
/**
 * 旧データ "1-2" → "2" に正規化。新データはそのまま。
 */
export const normalizeClass = (cls: string): string =>
  cls.includes("-") ? cls.split("-")[1] : cls;

/**
 * 表示用フォーマット: "B 太田"、"2 高橋"
 */
export const formatName = (m: Pick<Member, "class" | "name">): string =>
  `${normalizeClass(m.class)} ${m.name}`;

/**
 * クラスのソート順を返す
 */
export const getClassOrder = (cls: string): number => {
  const n = normalizeClass(cls);
  if (!isNaN(Number(n))) return Number(n);
  return ["A", "B", "C", "D", "E", "I", "M"].indexOf(n);
};

/**
 * class → name の順でソート
 */
export const sortMembers = <T extends Pick<Member, "class" | "name">>(list: T[]): T[] =>
  [...list].sort((a, b) => {
    const diff = getClassOrder(a.class) - getClassOrder(b.class);
    return diff !== 0 ? diff : a.name.localeCompare(b.name, "ja");
  });

/**
 * 学年でグループ化し、学年昇順・各グループ内ソート済みで返す
 */
export const groupByGrade = <T extends Pick<Member, "grade" | "class" | "name">>(
  members: T[]
): [string, T[]][] => {
  const map: Record<string, T[]> = {};
  for (const m of members) {
    (map[m.grade] ??= []).push(m);
  }
  return Object.entries(map)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([grade, list]) => [grade, sortMembers(list)]);
};
