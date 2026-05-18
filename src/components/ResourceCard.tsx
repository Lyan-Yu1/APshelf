"use client";

import { useState } from "react";
import { YoutubeEmbed } from "@/components/YoutubeEmbed";
import type { ResourceSeed } from "@/types/ap";

export function ResourceCard({
  resource,
  watched,
  onWatchedChange,
}: {
  resource: ResourceSeed;
  watched?: boolean;
  onWatchedChange?: (resourceId: string, watched: boolean) => void;
}) {
  const [showEmbed, setShowEmbed] = useState(false);

  return (
    <article className="card-surface rounded-lg p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.12em] text-[color:var(--muted)]">{resource.provider}</p>
          <h3 className="mt-1 text-xl font-black text-[color:var(--foreground)]">{resource.title}</h3>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{resource.appUseCase}</p>
        </div>
        <label className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[color:var(--line)] bg-[#fff8e8] px-3 py-2 text-sm font-bold">
          <input
            type="checkbox"
            checked={Boolean(watched)}
            onChange={(event) => onWatchedChange?.(resource.id, event.target.checked)}
            className="h-4 w-4 accent-[color:var(--green)]"
          />
          Watched/used
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {resource.apAligned ? <Badge label="AP aligned" tone="green" /> : null}
        {resource.redditRecommended ? <Badge label="Reddit recommended" tone="gold" /> : null}
        <Badge label={resource.kind.replaceAll("_", " ")} tone="blue" />
        {resource.unitTags?.map((unit) => <Badge key={unit} label={`Unit ${unit}`} tone="neutral" />)}
      </div>
      {resource.redditSourceNotes ? <p className="mt-3 text-xs font-semibold text-[color:var(--muted)]">{resource.redditSourceNotes}</p> : null}
      <div className="mt-4 flex flex-wrap gap-2">
        {resource.embedUrl ? (
          <button
            type="button"
            onClick={() => setShowEmbed((value) => !value)}
            className="rounded-lg border border-[color:var(--green)] bg-[color:var(--green)] px-3 py-2 text-sm font-black text-white"
          >
            {showEmbed ? "Hide embed" : "Embed playlist"}
          </button>
        ) : null}
        <a
          href={resource.url}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-[color:var(--line)] bg-[#fff8e8] px-3 py-2 text-sm font-black text-[color:var(--foreground)]"
        >
          Open source
        </a>
      </div>
      {showEmbed && resource.embedUrl ? (
        <div className="mt-4">
          <YoutubeEmbed embedUrl={resource.embedUrl} title={resource.title} />
        </div>
      ) : null}
    </article>
  );
}

function Badge({ label, tone }: { label: string; tone: "green" | "gold" | "blue" | "neutral" }) {
  const toneClass =
    tone === "green"
      ? "border-green-700/30 bg-green-50 text-green-800"
      : tone === "gold"
        ? "border-orange-700/30 bg-orange-50 text-orange-800"
        : tone === "blue"
          ? "border-blue-700/30 bg-blue-50 text-blue-800"
          : "border-[color:var(--line)] bg-[#fff8e8] text-[color:var(--muted)]";
  return <span className={`rounded-full border px-2 py-1 text-xs font-black uppercase tracking-[0.08em] ${toneClass}`}>{label}</span>;
}
