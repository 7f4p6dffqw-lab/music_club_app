"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import { Card, PageTitle, Button, EmptyState } from "@/components/ui";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, orderBy, deleteDoc, doc } from "firebase/firestore";
import type { Attendance } from "@/lib/memberUtils";

export default function History() {
  const [records, setRecords] = useState<Attendance[]>([]);

  useEffect(() => {
    getDocs(query(collection(db, "attendances"), orderBy("joinedAt", "desc"))).then((snap) =>
      setRecords(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Attendance)))
    );
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("この記録を削除しますか？")) return;
    await deleteDoc(doc(db, "attendances", id));
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div style={{ background: "var(--surface)", minHeight: "100vh" }}>
      <Header />
      <div className="max-w-md mx-auto px-4 py-6">
        <PageTitle>活動履歴</PageTitle>

        {records.length === 0
          ? <EmptyState message="記録がまだありません" />
          : records.map((r) => (
            <Card key={r.id}>
              {/* ヘッダー行 */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-xs" style={{ color: "var(--muted)" }}>{r.date}</span>
                  {r.band && (
                    <span
                      className="ml-2 text-xs px-2 py-0.5 rounded-full"
                      style={{ background: "var(--accent-dim, #3d3680)", color: "var(--accent-light)" }}
                    >
                      {r.band}
                    </span>
                  )}
                </div>
                <span className="font-mono text-sm font-bold" style={{ color: "var(--accent-light)" }}>
                  {r.entryTime} – {r.exitTime}
                </span>
              </div>

              {/* 代表 */}
              <div className="text-sm mb-2" style={{ color: "var(--fg)" }}>
                <span style={{ color: "var(--muted)" }}>代表　</span>
                {r.leader}
              </div>

              {/* メンバー */}
              {r.others && r.others.length > 0 && (
                <div className="text-sm" style={{ color: "var(--fg-sub)" }}>
                  <span style={{ color: "var(--muted)" }}>参加　</span>
                  {r.others.join(" / ")}
                </div>
              )}

              <div className="flex justify-end mt-3">
                <Button variant="ghost" onClick={() => handleDelete(r.id)} className="text-xs px-2 py-1">
                  削除
                </Button>
              </div>
            </Card>
          ))}
      </div>
    </div>
  );
}
