"use client";

import Link from "next/link";
import { ProgressMeter } from "@/components/ProgressMeter";
import { UnitOverview } from "@/components/UnitOverview";
import { apCalculusBCUnits } from "@/data/apCalculusBCCurriculum";
import { calculateTotalProgress, useProgressStorage } from "@/lib/progressStorage";

export default function CalculusBCPage() {
  const { snapshot } = useProgressStorage();
  const totalProgress = calculateTotalProgress(apCalculusBCUnits, snapshot.topicProgress);
  const nextTask = snapshot.studyTasks
    .filter((task) => task.status !== "complete")
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  const completeTasks = snapshot.studyTasks.filter((task) => task.status === "complete").length;
  const taskProgress = snapshot.studyTasks.length ? Math.round((completeTasks / snapshot.studyTasks.length) * 100) : 0;

  return (
    <main className="grid gap-5">
      <section className="card-surface overflow-hidden rounded-lg p-6">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[color:var(--muted)]">Course roadmap</p>
            <h1 className="mt-2 text-4xl font-black leading-none text-[color:var(--foreground)] sm:text-6xl">AP Calculus BC Self-Study</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[color:var(--muted)]">
              A full AP Calculus BC pathway for students studying without a school class: official units, readiness review, embedded playlists, FRQ/MCQ practice, and calendar planning.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/courses/ap-calculus-bc/precalc-readiness" className="rounded-lg border border-[color:var(--green)] bg-[color:var(--green)] px-4 py-3 text-sm font-black text-white">
                Start BC Readiness Check
              </Link>
              <Link href="/courses/ap-calculus-bc/calendar" className="rounded-lg border border-[color:var(--line)] bg-[#fff8e8] px-4 py-3 text-sm font-black">
                Generate Study Calendar
              </Link>
              <Link href="/courses/ap-calculus-bc/resources" className="rounded-lg border border-[color:var(--line)] bg-[#fff8e8] px-4 py-3 text-sm font-black">
                Open Resources
              </Link>
              <Link href="/courses/ap-calculus-bc/practice" className="rounded-lg border border-[color:var(--line)] bg-[#fff8e8] px-4 py-3 text-sm font-black">
                Open Practice
              </Link>
            </div>
          </div>
          <div className="grid gap-4 rounded-lg border border-[color:var(--line)] bg-[#fff8e8] p-4">
            <ProgressMeter label="Topic progress" value={totalProgress} />
            <ProgressMeter label="Calendar progress" value={taskProgress} />
            <div className="rounded-lg border border-[color:var(--line)] bg-[#fffaf0] p-4">
              <p className="text-xs font-black uppercase tracking-[0.12em] text-[color:var(--muted)]">Next scheduled task</p>
              <p className="mt-2 font-black">{nextTask?.title ?? "No generated calendar yet"}</p>
              {nextTask ? <p className="mt-1 text-sm font-semibold text-[color:var(--muted)]">{nextTask.date} - {nextTask.estimatedMinutes} minutes</p> : null}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4">
        {apCalculusBCUnits.map((unit, index) => (
          <UnitOverview key={unit.id} unit={unit} defaultOpen={index === 0} />
        ))}
      </section>
    </main>
  );
}
