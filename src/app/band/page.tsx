"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import {
  Card, SectionTitle, PageTitle, Button, Input,
  MemberGroup, CheckRow, RadioRow, EmptyState,
} from "@/components/ui";
import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { formatName, groupByGrade, type Member } from "@/lib/memberUtils";

export default function BandPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [leader, setLeader] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [allMembers, setAllMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getDocs(collection(db, "members")).then((snap) =>
      setAllMembers(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Member)))
    );
  }, []);

  const grouped = groupByGrade(allMembers);

  const toggleMember = (full: string) => {
    if (selected.includes(full)) {
      setSelected(selected.filter((m) => m !== full));
      if (leader === full) setLeader("");
    } else {
      setSelected([...selected, full]);
    }
  };

  const handleAdd = async () => {
    if (!name.trim()) { alert("バンド名を入力してください"); return; }
    if (!leader)      { alert("代表を選択してください"); return; }

    setLoading(true);
    try {
      await addDoc(collection(db, "bands"), {
        name: name.trim(), leader, members: selected,
      });
      router.push("/bands");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "var(--surface)", minHeight: "100vh" }}>
      <Header />
      <div className="max-w-md mx-auto px-4 py-6">
        <PageTitle>バンド登録</PageTitle>

        <Card>
          <SectionTitle>バンド名</SectionTitle>
          <Input value={name} onChange={setName} placeholder="バンド名を入力" />
        </Card>

        <Card>
          <SectionTitle>メンバー選択</SectionTitle>
          <div className="max-h-64 overflow-y-auto pr-1">
            {grouped.length === 0
              ? <EmptyState message="部員が登録されていません" />
              : grouped.map(([grade, list]) => (
                <MemberGroup key={grade} grade={grade}>
                  {list.map((m) => {
                    const full = formatName(m);
                    return (
                      <CheckRow
                        key={m.id}
                        label={full}
                        checked={selected.includes(full)}
                        onChange={() => toggleMember(full)}
                      />
                    );
                  })}
                </MemberGroup>
              ))}
          </div>
        </Card>

        <Card>
          <SectionTitle>代表（選んだメンバーから）</SectionTitle>
          {selected.length === 0
            ? <p className="text-sm py-1" style={{ color: "var(--muted)" }}>先にメンバーを選んでください</p>
            : <div className="space-y-1">
                {selected.map((m) => (
                  <RadioRow
                    key={m} label={m} name="leader"
                    checked={leader === m}
                    onChange={() => setLeader(m)}
                  />
                ))}
              </div>
          }
        </Card>

        <Button onClick={handleAdd} className="w-full py-3 text-base" disabled={loading}>
          {loading ? "登録中..." : "登録する"}
        </Button>
      </div>
    </div>
  );
}
