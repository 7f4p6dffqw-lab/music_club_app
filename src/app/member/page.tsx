"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { Card, SectionTitle, PageTitle, Button, Input, Select } from "@/components/ui";
import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { GRADES, CLASS_OPTIONS, DEFAULT_CLASS } from "@/lib/memberUtils";

export default function MemberPage() {
  const router = useRouter();
  const [name, setName]           = useState("");
  const [grade, setGrade]         = useState("1");
  const [className, setClassName] = useState(DEFAULT_CLASS["1"]);
  const [loading, setLoading]     = useState(false);

  const handleGradeChange = (g: string) => {
    setGrade(g);
    setClassName(DEFAULT_CLASS[g] ?? DEFAULT_CLASS["default"]);
  };

  const classOptions = CLASS_OPTIONS[grade] ?? CLASS_OPTIONS["default"];

  const handleAdd = async () => {
    if (!name.trim()) { alert("名前を入力してください"); return; }

    const q = query(
      collection(db, "members"),
      where("name", "==", name.trim()),
      where("grade", "==", grade),
      where("class", "==", className)
    );
    const snap = await getDocs(q);
    if (!snap.empty) { alert("その部員はすでに登録されています"); return; }

    setLoading(true);
    try {
      await addDoc(collection(db, "members"), {
        name: name.trim(), grade, class: className,
      });
      router.push("/members");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "var(--surface)", minHeight: "100vh" }}>
      <Header />
      <div className="max-w-md mx-auto px-4 py-6">
        <PageTitle>部員登録</PageTitle>

        <Card>
          <SectionTitle>名前</SectionTitle>
          <Input value={name} onChange={setName} placeholder="名前を入力" />
        </Card>

        <Card>
          <SectionTitle>学年・クラス</SectionTitle>
          <div className="flex gap-3">
            <Select value={grade} onChange={handleGradeChange} className="flex-1">
              {GRADES.map((g) => (
                <option key={g} value={g}>{g}年</option>
              ))}
            </Select>
            <Select value={className} onChange={setClassName} className="flex-1">
              {classOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </Select>
          </div>
        </Card>

        <Button onClick={handleAdd} className="w-full py-3 text-base" disabled={loading}>
          {loading ? "登録中..." : "登録する"}
        </Button>
      </div>
    </div>
  );
}
