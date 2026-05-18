"use client";

import type { APTopic, CompletionStatus } from "@/types/ap";

export function TopicChecklist({
  topics,
  progress,
  onToggle,
}: {
  topics: APTopic[];
  progress: Record<string, CompletionStatus>;
  onToggle: (topicId: string, complete: boolean) => void;
}) {
  return (
    <div className="divide-y divide-[color:var(--line)] overflow-hidden rounded-lg border border-[color:var(--line)]">
      {topics.map((topic) => {
        const complete = progress[topic.id] === "complete";
        return (
          <label key={topic.id} className="grid gap-3 bg-[#fffaf0] p-4 sm:grid-cols-[auto_1fr]">
            <input
              type="checkbox"
              checked={complete}
              onChange={(event) => onToggle(topic.id, event.target.checked)}
              className="mt-1 h-5 w-5 accent-[color:var(--green)]"
              aria-label={`Mark ${topic.title} complete`}
            />
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-2">
                <span className="font-black text-[color:var(--foreground)]">{topic.title}</span>
                {topic.bcOnly ? (
                  <span className="rounded-full border border-[color:var(--blue)] bg-blue-50 px-2 py-0.5 text-[0.68rem] font-black uppercase tracking-[0.12em] text-[color:var(--blue)]">
                    BC only
                  </span>
                ) : null}
                {topic.readinessOnly ? (
                  <span className="rounded-full border border-[color:var(--gold)] bg-orange-50 px-2 py-0.5 text-[0.68rem] font-black uppercase tracking-[0.12em] text-[color:var(--gold)]">
                    Readiness
                  </span>
                ) : null}
              </span>
              <span className="mt-1 block text-sm leading-6 text-[color:var(--muted)]">{topic.description}</span>
              <span className="mt-2 flex flex-wrap gap-2">
                {topic.skillFocus?.map((skill) => (
                  <span key={skill} className="rounded-full bg-[#edf5e8] px-2 py-1 text-xs font-bold text-[color:var(--green)]">
                    {skill}
                  </span>
                ))}
              </span>
            </span>
          </label>
        );
      })}
    </div>
  );
}
