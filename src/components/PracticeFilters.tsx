"use client";

import type { ReactNode } from "react";
import type { CourseTrack, PracticeItem, PracticeSource } from "@/types/ap";

export type PracticeFilterState = {
  courseTrack: CourseTrack | "ALL";
  type: PracticeItem["type"] | "ALL";
  source: PracticeSource | "ALL";
  unit: string;
  calculator: "ALL" | "calculator" | "no_calculator";
  bcOnly: boolean;
};

export function PracticeFilters({
  filters,
  onChange,
}: {
  filters: PracticeFilterState;
  onChange: (filters: PracticeFilterState) => void;
}) {
  return (
    <div className="card-surface grid gap-3 rounded-lg p-4 md:grid-cols-2 xl:grid-cols-6">
      <Select label="Track" value={filters.courseTrack} onChange={(value) => onChange({ ...filters, courseTrack: value as PracticeFilterState["courseTrack"] })}>
        <option value="ALL">All</option>
        <option value="CALC_BC">AP Calculus BC</option>
        <option value="PRECALC_READINESS">Precalculus Readiness</option>
      </Select>
      <Select label="Type" value={filters.type} onChange={(value) => onChange({ ...filters, type: value as PracticeFilterState["type"] })}>
        <option value="ALL">All</option>
        <option value="MCQ">MCQ</option>
        <option value="FRQ">FRQ</option>
        <option value="PRACTICE_SET">Practice set</option>
        <option value="EXAM_REVIEW">Exam review</option>
      </Select>
      <Select label="Source" value={filters.source} onChange={(value) => onChange({ ...filters, source: value as PracticeFilterState["source"] })}>
        <option value="ALL">All</option>
        <option value="PDF_SAMPLE">PDF sample</option>
        <option value="COLLEGE_BOARD_PAST_FRQ">College Board official</option>
        <option value="FLIPPED_MATH">FlippedMath</option>
        <option value="CALCPREP">CalcPrep</option>
        <option value="MATH_MEDIC">Math Medic</option>
        <option value="TURKVIDS">TurkVids</option>
      </Select>
      <Select label="Unit" value={filters.unit} onChange={(value) => onChange({ ...filters, unit: value })}>
        <option value="ALL">All</option>
        {Array.from({ length: 10 }, (_, index) => index + 1).map((unit) => (
          <option key={unit} value={String(unit)}>
            Unit {unit}
          </option>
        ))}
      </Select>
      <Select label="Calculator" value={filters.calculator} onChange={(value) => onChange({ ...filters, calculator: value as PracticeFilterState["calculator"] })}>
        <option value="ALL">All</option>
        <option value="calculator">Calculator required</option>
        <option value="no_calculator">No calculator</option>
      </Select>
      <label className="flex items-end gap-2 rounded-lg border border-[color:var(--line)] bg-[#fff8e8] px-3 py-2 text-sm font-black">
        <input
          type="checkbox"
          checked={filters.bcOnly}
          onChange={(event) => onChange({ ...filters, bcOnly: event.target.checked })}
          className="mb-1 h-4 w-4 accent-[color:var(--green)]"
        />
        BC-only topics
      </label>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <label className="grid gap-1 text-xs font-black uppercase tracking-[0.12em] text-[color:var(--muted)]">
      {label}
      <select className="field text-sm normal-case tracking-normal text-[color:var(--foreground)]" value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
    </label>
  );
}
