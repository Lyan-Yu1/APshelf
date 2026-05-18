"use client";

import { useState } from "react";
import { PracticeCard } from "@/components/PracticeCard";
import { PracticeFilters, type PracticeFilterState } from "@/components/PracticeFilters";
import { apCalculusBCPractice } from "@/data/apCalculusBCPractice";
import { useProgressStorage } from "@/lib/progressStorage";

const defaultFilters: PracticeFilterState = {
  courseTrack: "ALL",
  type: "ALL",
  source: "ALL",
  unit: "ALL",
  calculator: "ALL",
  bcOnly: false,
};

export default function PracticePage() {
  const { snapshot, actions } = useProgressStorage();
  const [filters, setFilters] = useState<PracticeFilterState>(defaultFilters);
  const filtered = apCalculusBCPractice.filter((item) => {
    if (filters.courseTrack !== "ALL" && item.courseTrack !== filters.courseTrack) return false;
    if (filters.type !== "ALL" && item.type !== filters.type) return false;
    if (filters.source !== "ALL" && item.source !== filters.source) return false;
    if (filters.unit !== "ALL" && !item.unitTags.includes(Number(filters.unit))) return false;
    if (filters.calculator === "calculator" && item.calculatorRequired !== true) return false;
    if (filters.calculator === "no_calculator" && item.calculatorRequired !== false) return false;
    if (filters.bcOnly && !item.skillTags?.includes("BC-only topics")) return false;
    return true;
  });

  return (
    <main className="grid gap-5">
      <section className="card-surface rounded-lg p-6">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[color:var(--muted)]">MCQ and FRQ practice</p>
        <h1 className="mt-2 text-4xl font-black">Practice Library</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[color:var(--muted)]">
          Filter MCQs, FRQs, practice sets, official College Board sources, calculator status, unit tags, and BC-only topic practice.
        </p>
      </section>

      <PracticeFilters filters={filters} onChange={setFilters} />

      <section className="grid gap-4 lg:grid-cols-2">
        {filtered.map((item) => (
          <PracticeCard
            key={item.id}
            item={item}
            status={snapshot.practiceProgress[item.id]}
            onAttempt={actions.setPracticeAttempted}
            onComplete={actions.setPracticeComplete}
          />
        ))}
      </section>
    </main>
  );
}
