"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { Card, PageTitle, Button, Input, EmptyState } from "@/components/ui";
import { db } from "@/lib/firebase";
import { collection, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { formatName, groupByGrade, type Member } from "@/lib/memberUtils";

export default function Members() {
  const [members, setMembers] = useState<Member[]>([]);
  const [editId, setEditId]   = useState<string | null>(null);
  const [editName, setEditName]   = useState("");
  const [editClass, setEditClass] = useState("");

  const fetchMembers = async () => {
    const snap = await getDocs(collection(db, "members"));
    setMembers(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Member)));
  };

  useEffect(() => { fetchMembers(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("この部員を削除しますか？")) return;
    await deleteDoc(doc(db, "members", id));
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const startEdit = (m: Member) => {
    setEditId(m.id); setEditName(m.name); setEditClass(m.class);
  };

  const handleSave = async (id: string) => {
    await updateDoc(doc(db, "members", id), { name: editName, class: editClass });
    setEditId(null);
    fetchMembers();
  };

  const grouped = groupByGrade(members);

  return (
    <div style={{ background: "var(--surface)", minHeight: "100vh" }}>
      <Header />
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-5">
          <PageTitle>部員一覧</PageTitle>
          <Link
            href="/member"
            className="text-sm px-3 py-1.5 rounded-lg font-medium"
            style={{ background: "var(--accent)", color: "#fff" }}
          >
            ＋ 登録
          </Link>
        </div>

        {grouped.length === 0
          ? <EmptyState message="部員が登録されていません" />
          : grouped.map(([grade, list]) => (
            <div key={grade} className="mb-4">
              <p className="text-xs font-bold tracking-widest uppercase mb-2 pl-1"
                 style={{ color: "var(--accent-light)" }}>
                {grade}年
              </p>

              {list.map((m) => (
                <Card key={m.id} className="mb-2">
                  {editId === m.id ? (
                    <div className="space-y-2">
                      <Input value={editName} onChange={setEditName} placeholder="名前" />
                      <Input value={editClass} onChange={setEditClass} placeholder="クラス（例: B, 2）" />
                      <div className="flex gap-2 justify-end">
                        <Button onClick={() => handleSave(m.id)}>保存</Button>
                        <Button variant="ghost" onClick={() => setEditId(null)}>キャンセル</Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <span style={{ color: "var(--fg)" }}>{formatName(m)}</span>
                      <div className="flex gap-2">
                        <Button variant="ghost" onClick={() => startEdit(m)} className="text-xs px-2 py-1">
                          編集
                        </Button>
                        <Button variant="danger" onClick={() => handleDelete(m.id)} className="text-xs px-2 py-1">
                          削除
                        </Button>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          ))}
      </div>
    </div>
  );
}
