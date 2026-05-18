"use client";

import Link from "next/link";
import { ProgressMeter } from "@/components/ProgressMeter";
import { ResourceCard } from "@/components/ResourceCard";
import { UnitOverview } from "@/components/UnitOverview";
import { YoutubeEmbed } from "@/components/YoutubeEmbed";
import { apCalculusBCResources } from "@/data/apCalculusBCResources";
import { apPrecalculusReadinessUnits } from "@/data/apPrecalculusReadiness";
import { calculateTotalProgress, useProgressStorage } from "@/lib/progressStorage";

export default function PrecalcReadinessPage() {
  const { snapshot, actions } = useProgressStorage();
  const progress = calculateTotalProgress(apPrecalculusReadinessUnits, snapshot.topicProgress);
  const playlist = apCalculusBCResources.find((resource) => resource.id === "algebros-ap-precalc-units-1-4");
  const flippedResources = apCalculusBCResources.filter(
    (resource) => resource.courseTrack === "PRECALC_READINESS" && resource.provider.includes("FlippedMath"),
  );

  return (
    <main className="grid gap-5">
      <section className="card-surface rounded-lg p-6">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[color:var(--muted)]">Prerequisite path</p>
            <h1 className="mt-2 text-4xl font-black leading-none text-[color:var(--foreground)] sm:text-5xl">
              AP Precalculus Readiness for AP Calculus BC
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[color:var(--muted)]">
              Use these Units 1-4 to close the exact function, algebra, trigonometry, polar, parametric, and modeling gaps that make BC self-study harder.
            </p>
            <Link href="/courses/ap-calculus-bc/calendar" className="mt-5 inline-flex rounded-lg border border-[color:var(--green)] bg-[color:var(--green)] px-4 py-3 text-sm font-black text-white">
              Build readiness into calendar
            </Link>
          </div>
          <div className="rounded-lg border border-[color:var(--line)] bg-[#fff8e8] p-4">
            <ProgressMeter label="Ready for Calculus BC" value={progress} />
            <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">
              Unit 4 is not assessed on the AP Precalculus exam, but it is useful before AP Calculus BC Unit 9.
            </p>
          </div>
        </div>
      </section>

      {playlist?.embedUrl ? (
        <section className="card-surface rounded-lg p-5">
          <div className="mb-4 flex flex-col gap-1">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[color:var(--muted)]">Embedded playlist</p>
            <h2 className="text-2xl font-black">{playlist.title}</h2>
          </div>
          <YoutubeEmbed embedUrl={playlist.embedUrl} title={playlist.title} />
        </section>
      ) : null}

      <section className="grid gap-4 lg:grid-cols-2">
        {flippedResources.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            watched={snapshot.resourceProgress[resource.id]}
            onWatchedChange={actions.setResourceWatched}
          />
        ))}
      </section>

      <section className="grid gap-4">
        {apPrecalculusReadinessUnits.map((unit, index) => (
          <UnitOverview key={unit.id} unit={unit} defaultOpen={index === 0} />
        ))}
      </section>
    </main>
  );
}
