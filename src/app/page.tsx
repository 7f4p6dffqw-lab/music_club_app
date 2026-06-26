"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import {
  Card, SectionTitle, PageTitle, Button, Select,
  MemberGroup, CheckRow, RadioRow, EmptyState,
} from "@/components/ui";
import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";
import {
  formatName, groupByGrade,
  ENTRY_TIMES, EXIT_TIMES,
  type Member, type Band,
} from "@/lib/memberUtils";

export default function Home() {
  const [members, setMembers] = useState<Member[]>([]);
  const [bands, setBands]     = useState<Band[]>([]);
  const [selectedBand, setSelectedBand] = useState("");
  const [others, setOthers]   = useState<string[]>([]);
  const [leader, setLeader]   = useState("");
  const [entryTime, setEntryTime] = useState(ENTRY_TIMES[0]);
  const [exitTime, setExitTime]   = useState(EXIT_TIMES[0]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Promise.all([
      getDocs(collection(db, "members")),
      getDocs(collection(db, "bands")),
    ]).then(([ms, bs]) => {
      setMembers(ms.docs.map((d) => ({ id: d.id, ...d.data() } as Member)));
      setBands(bs.docs.map((d) => ({ id: d.id, ...d.data() } as Band)));
    });
  }, []);

  const grouped = groupByGrade(members);
  const isKojin = selectedBand === "個人練習";

  const handleBandSelect = (val: string) => {
    setSelectedBand(val);
    setLeader("");
    setOthers([]);
    if (!val || val === "個人練習") return;
    const band = bands.find((b) => b.name === val);
    if (band) {
      setOthers([...new Set(band.members)]);
      setLeader(band.leader);
    }
  };

  const toggleOther = (name: string) => {
    if (others.includes(name)) {
      setOthers(others.filter((o) => o !== name));
      if (leader === name) setLeader("");
    } else {
      setOthers([...others, name]);
    }
  };

  const handleSubmit = async () => {
    if (entryTime >= exitTime) { alert("退出は入室より後にしてください"); return; }
    if (!leader)               { alert("代表を選択してください"); return; }
    if (!selectedBand)         { alert("バンドまたは個人練習を選択してください"); return; }

    setLoading(true);
    try {
      await addDoc(collection(db, "attendances"), {
        leader, others,
        band: selectedBand,
        entryTime, exitTime,
        date: new Date().toISOString().split("T")[0],
        joinedAt: new Date(),
      });
      alert("記録完了！");
      setLeader(""); setOthers("" as unknown as string[]); setOthers([]); setSelectedBand("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "var(--surface)", minHeight: "100vh" }}>
      <Header />
      <div className="max-w-md mx-auto px-4 py-6">
        <PageTitle>活動記録</PageTitle>

        {/* バンド選択 */}
        <Card>
          <SectionTitle>バンド / 個人練習</SectionTitle>
          <Select value={selectedBand} onChange={handleBandSelect} className="w-full">
            <option value="">-- 選択してください --</option>
            <option value="個人練習">個人練習</option>
            {bands.map((b) => (
              <option key={b.id} value={b.name}>{b.name}</option>
            ))}
          </Select>
        </Card>

        {/* メンバー選択（バンドのみ） */}
        {selectedBand && !isKojin && (
          <Card>
            <SectionTitle>参加メンバー</SectionTitle>
            <div className="max-h-60 overflow-y-auto pr-1">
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
                          checked={others.includes(full)}
                          onChange={() => toggleOther(full)}
                        />
                      );
                    })}
                  </MemberGroup>
                ))}
            </div>
          </Card>
        )}

        {/* 代表選択 */}
        {selectedBand && (
          <Card>
            <SectionTitle>代表者</SectionTitle>
            {isKojin ? (
              <div className="max-h-60 overflow-y-auto pr-1">
                {grouped.map(([grade, list]) => (
                  <MemberGroup key={grade} grade={grade}>
                    {list.map((m) => {
                      const full = formatName(m);
                      return (
                        <RadioRow
                          key={m.id}
                          label={full}
                          name="leader"
                          checked={leader === full}
                          onChange={() => setLeader(full)}
                        />
                      );
                    })}
                  </MemberGroup>
                ))}
              </div>
            ) : others.length === 0 ? (
              <p className="text-sm py-2" style={{ color: "var(--muted)" }}>
                先にメンバーを選択してください
              </p>
            ) : (
              <div className="space-y-1">
                {others.map((m) => (
                  <RadioRow
                    key={m}
                    label={m}
                    name="leader"
                    checked={leader === m}
                    onChange={() => setLeader(m)}
                  />
                ))}
              </div>
            )}
          </Card>
        )}

        {/* 時間 */}
        <Card>
          <SectionTitle>活動時間</SectionTitle>
          <div className="flex items-center gap-3">
            <Select value={entryTime} onChange={setEntryTime} className="flex-1">
              {ENTRY_TIMES.map((t) => <option key={t}>{t}</option>)}
            </Select>
            <span style={{ color: "var(--muted)" }}>→</span>
            <Select value={exitTime} onChange={setExitTime} className="flex-1">
              {EXIT_TIMES.map((t) => <option key={t}>{t}</option>)}
            </Select>
          </div>
        </Card>

        <Button onClick={handleSubmit} className="w-full py-3 text-base" disabled={loading}>
          {loading ? "送信中..." : "記録する"}
        </Button>
      </div>
    </div>
  );
}
