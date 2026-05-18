"use client";

import type { CompletionStatus, PracticeItem } from "@/types/ap";

export function PracticeCard({
  item,
  status,
  onAttempt,
  onComplete,
}: {
  item: PracticeItem;
  status?: CompletionStatus;
  onAttempt?: (practiceItemId: string) => void;
  onComplete?: (practiceItemId: string, complete: boolean) => void;
}) {
  const complete = status === "complete";
  const attempted = status === "in_progress" || complete;

  return (
    <article className="card-surface rounded-lg p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.12em] text-[color:var(--muted)]">{item.source.replaceAll("_", " ")}</p>
          <h3 className="mt-1 text-xl font-black text-[color:var(--foreground)]">{item.title}</h3>
          {item.notes ? <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{item.notes}</p> : null}
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onAttempt?.(item.id)}
            className={`rounded-lg border px-3 py-2 text-sm font-black ${attempted ? "border-[color:var(--green)] bg-[#edf5e8] text-[color:var(--green)]" : "border-[color:var(--line)] bg-[#fff8e8]"}`}
          >
            Attempted
          </button>
          <label className="inline-flex items-center gap-2 rounded-lg border border-[color:var(--line)] bg-[#fff8e8] px-3 py-2 text-sm font-black">
            <input
              type="checkbox"
              checked={complete}
              onChange={(event) => onComplete?.(item.id, event.target.checked)}
              className="h-4 w-4 accent-[color:var(--green)]"
            />
            Complete
          </label>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge label={item.type.replaceAll("_", " ")} />
        {item.unitTags.map((unit) => <Badge key={unit} label={`Unit ${unit}`} />)}
        <Badge label={item.calculatorRequired === undefined ? "calculator varies" : item.calculatorRequired ? "calculator" : "no calculator"} />
        {item.answerAvailable ? <Badge label="answers" /> : null}
        {item.scoringGuidelinesAvailable ? <Badge label="scoring guidelines" /> : null}
        {item.skillTags?.includes("BC-only topics") ? <Badge label="BC only" /> : null}
      </div>
      {(item.pdfPageStart || item.pdfPageEnd) && (
        <p className="mt-3 text-xs font-bold text-[color:var(--muted)]">
          PDF pages {item.pdfPageStart}
          {item.pdfPageEnd && item.pdfPageEnd !== item.pdfPageStart ? `-${item.pdfPageEnd}` : ""}
        </p>
      )}
      {item.sourceUrl ? (
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex rounded-lg border border-[color:var(--green)] bg-[color:var(--green)] px-3 py-2 text-sm font-black text-white"
        >
          Open practice
        </a>
      ) : null}
    </article>
  );
}

function Badge({ label }: { label: string }) {
  return <span className="rounded-full border border-[color:var(--line)] bg-[#fff8e8] px-2 py-1 text-xs font-black uppercase tracking-[0.08em] text-[color:var(--muted)]">{label}</span>;
}
