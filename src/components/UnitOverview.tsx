"use client";

import { PracticeCard } from "@/components/PracticeCard";
import { ProgressMeter } from "@/components/ProgressMeter";
import { ResourceCard } from "@/components/ResourceCard";
import { TopicChecklist } from "@/components/TopicChecklist";
import { practiceForUnit } from "@/data/apCalculusBCPractice";
import { resourcesForUnit } from "@/data/apCalculusBCResources";
import { calculateUnitProgress, useProgressStorage } from "@/lib/progressStorage";
import type { APUnit } from "@/types/ap";

export function UnitOverview({ unit, defaultOpen = false }: { unit: APUnit; defaultOpen?: boolean }) {
  const { snapshot, actions } = useProgressStorage();
  const unitProgress = calculateUnitProgress(unit, snapshot.topicProgress);
  const resources = resourcesForUnit(unit.courseTrack, unit.unitNumber);
  const practice = practiceForUnit(unit.courseTrack, unit.unitNumber);

  return (
    <details open={defaultOpen} className="card-surface overflow-hidden rounded-lg">
      <summary className="grid cursor-pointer gap-4 bg-[#fff8e8] p-5 lg:grid-cols-[1fr_260px]">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[color:var(--muted)]">Unit {unit.unitNumber}</p>
          <h2 className="mt-1 text-2xl font-black text-[color:var(--foreground)]">{unit.title}</h2>
          {unit.description ? <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{unit.description}</p> : null}
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-black uppercase tracking-[0.08em]">
            {unit.examWeight ? <span className="rounded-full border border-[color:var(--line)] bg-[#fffaf0] px-2 py-1">{unit.examWeight}</span> : null}
            {unit.estimatedClassPeriods ? <span className="rounded-full border border-[color:var(--line)] bg-[#fffaf0] px-2 py-1">{unit.estimatedClassPeriods}</span> : null}
            {unit.assessedOnExam === false ? (
              <span className="rounded-full border border-[color:var(--coral)] bg-red-50 px-2 py-1 text-[color:var(--coral)]">
                not assessed on AP Precalculus exam, useful for BC Unit 9
              </span>
            ) : null}
          </div>
        </div>
        <ProgressMeter label="Unit progress" value={unitProgress} />
      </summary>
      <div className="grid gap-5 p-5">
        <section>
          <h3 className="mb-3 text-lg font-black">Topic checklist</h3>
          <TopicChecklist topics={unit.topics} progress={snapshot.topicProgress} onToggle={actions.setTopicComplete} />
        </section>
        <section>
          <h3 className="mb-3 text-lg font-black">Recommended resources</h3>
          <div className="grid gap-3">
            {resources.length ? (
              resources.slice(0, 4).map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  watched={snapshot.resourceProgress[resource.id]}
                  onWatchedChange={actions.setResourceWatched}
                />
              ))
            ) : (
              <p className="rounded-lg border border-[color:var(--line)] bg-[#fff8e8] p-4 text-sm font-semibold text-[color:var(--muted)]">
                No resource tagged to this unit yet.
              </p>
            )}
          </div>
        </section>
        <section>
          <h3 className="mb-3 text-lg font-black">Practice cards</h3>
          <div className="grid gap-3">
            {practice.slice(0, 4).map((item) => (
              <PracticeCard
                key={item.id}
                item={item}
                status={snapshot.practiceProgress[item.id]}
                onAttempt={actions.setPracticeAttempted}
                onComplete={actions.setPracticeComplete}
              />
            ))}
          </div>
        </section>
      </div>
    </details>
  );
}
