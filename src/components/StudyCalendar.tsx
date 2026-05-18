"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { defaultPlanInput, generateStudyPlan } from "@/lib/studyPlan";
import { useProgressStorage } from "@/lib/progressStorage";
import type { CompletionStatus, StudyPlanInput, StudyTask } from "@/types/ap";

const weekdays = [
  { value: 0, label: "Sun" },
  { value: 1, label: "Mon" },
  { value: 2, label: "Tue" },
  { value: 3, label: "Wed" },
  { value: 4, label: "Thu" },
  { value: 5, label: "Fri" },
  { value: 6, label: "Sat" },
];

export function StudyCalendar() {
  const { snapshot, actions } = useProgressStorage();
  const [input, setInput] = useState<StudyPlanInput>(defaultPlanInput);
  const groupedTasks = useMemo(() => groupByDate(snapshot.studyTasks), [snapshot.studyTasks]);

  function updateInput<T extends keyof StudyPlanInput>(key: T, value: StudyPlanInput[T]) {
    setInput((current) => ({ ...current, [key]: value }));
  }

  function generate() {
    actions.setStudyTasks(ensureFinalReviewTasks(generateStudyPlan(input), input));
  }

  function addManualTask() {
    actions.createTask({
      id: `manual-${Date.now()}`,
      title: "Manual study block",
      courseTrack: "CALC_BC",
      date: input.startDate,
      estimatedMinutes: 60,
      taskType: "review",
      unitTags: [],
      status: "not_started",
    });
  }

  return (
    <div className="grid gap-5">
      <section className="card-surface rounded-lg p-5">
        <div className="grid gap-4 lg:grid-cols-4">
          <Field label="Start date">
            <input className="field" type="date" value={input.startDate} onChange={(event) => updateInput("startDate", event.target.value)} />
          </Field>
          <Field label="AP exam date">
            <input className="field" type="date" value={input.examDate} onChange={(event) => updateInput("examDate", event.target.value)} />
          </Field>
          <Field label="Hours per week">
            <input
              className="field"
              type="number"
              min="1"
              max="40"
              step="0.5"
              value={input.hoursPerWeek}
              onChange={(event) => updateInput("hoursPerWeek", Number(event.target.value))}
            />
          </Field>
          <Field label="Target score">
            <select className="field" value={input.targetScore} onChange={(event) => updateInput("targetScore", event.target.value as StudyPlanInput["targetScore"])}>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
          </Field>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <fieldset>
            <legend className="mb-2 text-xs font-black uppercase tracking-[0.12em] text-[color:var(--muted)]">Study days</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-7">
              {weekdays.map((day) => (
                <label key={day.value} className="flex items-center justify-center gap-2 rounded-lg border border-[color:var(--line)] bg-[#fff8e8] px-3 py-2 text-sm font-black">
                  <input
                    type="checkbox"
                    checked={input.studyDays.includes(day.value)}
                    onChange={(event) => {
                      const next = event.target.checked ? [...input.studyDays, day.value] : input.studyDays.filter((value) => value !== day.value);
                      updateInput("studyDays", next.sort());
                    }}
                    className="h-4 w-4 accent-[color:var(--green)]"
                  />
                  {day.label}
                </label>
              ))}
            </div>
          </fieldset>
          <Field label="Readiness level">
            <select className="field" value={input.readinessLevel} onChange={(event) => updateInput("readinessLevel", event.target.value as StudyPlanInput["readinessLevel"])}>
              <option value="weak">Weak</option>
              <option value="moderate">Moderate</option>
              <option value="strong">Strong</option>
            </select>
          </Field>
          <label className="flex items-end gap-2 rounded-lg border border-[color:var(--line)] bg-[#fff8e8] px-3 py-2 text-sm font-black">
            <input
              type="checkbox"
              checked={input.includeReadiness}
              onChange={(event) => updateInput("includeReadiness", event.target.checked)}
              className="mb-1 h-4 w-4 accent-[color:var(--green)]"
            />
            Include AP Precalculus readiness
          </label>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={generate} className="rounded-lg border border-[color:var(--green)] bg-[color:var(--green)] px-4 py-3 text-sm font-black text-white">
            Generate study calendar
          </button>
          <button type="button" onClick={addManualTask} className="rounded-lg border border-[color:var(--line)] bg-[#fff8e8] px-4 py-3 text-sm font-black">
            Add manual task
          </button>
        </div>
      </section>

      {snapshot.studyTasks.length === 0 ? (
        <section className="rounded-lg border border-dashed border-[color:var(--line)] bg-[#fff8e8]/70 p-6 text-sm font-semibold text-[color:var(--muted)]">
          Generate a plan to create lesson, video, MCQ, FRQ, review, and buffer tasks.
        </section>
      ) : (
        <section className="grid gap-3">
          {Object.entries(groupedTasks).map(([date, tasks]) => (
            <article key={date} className="card-surface overflow-hidden rounded-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#edf5e8] px-4 py-3">
                <h2 className="font-black">{formatDate(date)}</h2>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-black uppercase tracking-[0.1em] text-[color:var(--green)]">
                  {Math.round(tasks.reduce((sum, task) => sum + task.estimatedMinutes, 0) / 6) / 10} hours
                </span>
              </div>
              <div className="divide-y divide-[color:var(--line)]">
                {tasks.map((task) => (
                  <TaskRow key={task.id} task={task} onPatch={actions.patchTask} onStatus={actions.setTaskStatus} onDelete={actions.removeTask} />
                ))}
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

function TaskRow({
  task,
  onPatch,
  onStatus,
  onDelete,
}: {
  task: StudyTask;
  onPatch: (taskId: string, patch: Partial<StudyTask>) => void;
  onStatus: (taskId: string, status: CompletionStatus) => void;
  onDelete: (taskId: string) => void;
}) {
  return (
    <div className="grid gap-3 bg-[#fffaf0] p-4 lg:grid-cols-[120px_1fr_120px_150px_auto]">
      <input className="field" type="date" value={task.date} onChange={(event) => onPatch(task.id, { date: event.target.value })} aria-label="Task date" />
      <input className="field" type="text" value={task.title} onChange={(event) => onPatch(task.id, { title: event.target.value })} aria-label="Task title" />
      <input
        className="field"
        type="number"
        min="15"
        step="15"
        value={task.estimatedMinutes}
        onChange={(event) => onPatch(task.id, { estimatedMinutes: Number(event.target.value) })}
        aria-label="Estimated minutes"
      />
      <select className="field" value={task.status} onChange={(event) => onStatus(task.id, event.target.value as CompletionStatus)} aria-label="Task status">
        <option value="not_started">Not started</option>
        <option value="in_progress">In progress</option>
        <option value="complete">Complete</option>
      </select>
      <button type="button" onClick={() => onDelete(task.id)} className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-black text-red-800">
        Delete
      </button>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-1 text-xs font-black uppercase tracking-[0.12em] text-[color:var(--muted)]">
      {label}
      {children}
    </label>
  );
}

function groupByDate(tasks: StudyTask[]): Record<string, StudyTask[]> {
  return [...tasks]
    .sort((a, b) => a.date.localeCompare(b.date))
    .reduce<Record<string, StudyTask[]>>((groups, task) => {
      groups[task.date] = groups[task.date] ?? [];
      groups[task.date].push(task);
      return groups;
    }, {});
}

function ensureFinalReviewTasks(tasks: StudyTask[], input: StudyPlanInput): StudyTask[] {
  if (tasks.some((task) => task.title.startsWith("Final review"))) {
    return tasks;
  }

  const dates = studyDatesBetween(input.startDate, input.examDate, input.studyDays).slice(-Math.min(6, input.studyDays.length * 2 || 6));
  const fallbackDates = dates.length > 0 ? dates : [input.examDate];
  const finalTasks: StudyTask[] = fallbackDates.map((date, index) => {
    const taskType = index % 3 === 0 ? "practice_frq" : index % 3 === 1 ? "practice_mcq" : "review";
    return {
      id: `final-review-${index + 1}-${date}`,
      title:
        taskType === "practice_frq"
          ? "Final review: timed mixed FRQ set"
          : taskType === "practice_mcq"
            ? "Final review: mixed MCQ timing block"
            : "Final review: Unit 9 and Unit 10 error log",
      courseTrack: "CALC_BC",
      date,
      estimatedMinutes: taskType === "review" ? 75 : 90,
      taskType,
      unitTags: taskType === "review" ? [9, 10] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      practiceItemId: taskType === "practice_frq" ? "calc-bc-mixed-final-frq" : taskType === "practice_mcq" ? "calc-bc-mixed-final-mcq" : undefined,
      status: "not_started",
    };
  });

  return [...tasks, ...finalTasks].sort((a, b) => a.date.localeCompare(b.date));
}

function studyDatesBetween(startIso: string, endIso: string, studyDays: number[]): string[] {
  const dates: string[] = [];
  const cursor = parseIsoDate(startIso);
  const end = parseIsoDate(endIso);
  while (cursor <= end) {
    if (studyDays.includes(cursor.getDay())) dates.push(toIsoDate(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

function formatDate(value: string): string {
  const date = parseIsoDate(value);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function parseIsoDate(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
