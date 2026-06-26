"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { Card, PageTitle, Button, EmptyState } from "@/components/ui";
import { db } from "@/lib/firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import type { Band } from "@/lib/memberUtils";

export default function Bands() {
  const [bands, setBands] = useState<Band[]>([]);

  useEffect(() => {
    getDocs(collection(db, "bands")).then((snap) =>
      setBands(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Band)))
    );
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("このバンドを削除しますか？")) return;
    await deleteDoc(doc(db, "bands", id));
    setBands((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div style={{ background: "var(--surface)", minHeight: "100vh" }}>
      <Header />
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-5">
          <PageTitle>バンド一覧</PageTitle>
          <Link
            href="/band"
            className="text-sm px-3 py-1.5 rounded-lg font-medium"
            style={{ background: "var(--accent)", color: "#fff" }}
          >
            ＋ 登録
          </Link>
        </div>

        {bands.length === 0
          ? <EmptyState message="バンドがまだ登録されていません" />
          : bands.map((b) => (
            <Card key={b.id}>
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-bold mb-1" style={{ color: "var(--fg)" }}>
                    {b.name}
                  </h2>
                  <p className="text-xs mb-2" style={{ color: "var(--muted)" }}>
                    代表：<span style={{ color: "var(--accent-light)" }}>{b.leader}</span>
                  </p>
                </div>
                <Button variant="ghost" onClick={() => handleDelete(b.id)} className="text-xs px-2 py-1">
                  削除
                </Button>
              </div>

              {b.members && b.members.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {b.members.map((m, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: "var(--elevated)",
                        color: "var(--fg-sub)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {m}
                    </span>
                  ))}
                </div>
              )}
            </Card>
          ))}
      </div>
    </div>
  );
}
