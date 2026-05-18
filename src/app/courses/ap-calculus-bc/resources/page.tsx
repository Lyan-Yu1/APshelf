"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { ResourceCard } from "@/components/ResourceCard";
import { apCalculusBCResources } from "@/data/apCalculusBCResources";
import { useProgressStorage } from "@/lib/progressStorage";

type ResourceFilters = {
  track: "ALL" | "CALC_BC" | "PRECALC_READINESS";
  unit: string;
  provider: string;
  youtubeOnly: boolean;
  practiceOnly: boolean;
  officialOnly: boolean;
  redditOnly: boolean;
};

const defaultFilters: ResourceFilters = {
  track: "ALL",
  unit: "ALL",
  provider: "ALL",
  youtubeOnly: false,
  practiceOnly: false,
  officialOnly: false,
  redditOnly: false,
};

export default function ResourcesPage() {
  const { snapshot, actions } = useProgressStorage();
  const [filters, setFilters] = useState<ResourceFilters>(defaultFilters);
  const providers = useMemo(() => [...new Set(apCalculusBCResources.map((resource) => resource.provider))].sort(), []);
  const filtered = apCalculusBCResources.filter((resource) => {
    if (filters.track !== "ALL" && resource.courseTrack !== filters.track) return false;
    if (filters.unit !== "ALL" && !resource.unitTags?.includes(Number(filters.unit))) return false;
    if (filters.provider !== "ALL" && resource.provider !== filters.provider) return false;
    if (filters.youtubeOnly && !["youtube_playlist", "youtube_channel", "review_playlist"].includes(resource.kind)) return false;
    if (filters.practiceOnly && !["practice_site", "official_frq"].includes(resource.kind)) return false;
    if (filters.officialOnly && resource.provider !== "College Board") return false;
    if (filters.redditOnly && !resource.redditRecommended) return false;
    return true;
  });

  return (
    <main className="grid gap-5">
      <section className="card-surface rounded-lg p-6">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[color:var(--muted)]">Resource library</p>
        <h1 className="mt-2 text-4xl font-black">AP Calculus BC Resources</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[color:var(--muted)]">
          Filter official pages, AP-aligned course sites, playlist embeds, practice sites, and student-recommended resources.
        </p>
      </section>

      <section className="card-surface grid gap-3 rounded-lg p-4 md:grid-cols-2 xl:grid-cols-4">
        <Select label="Track" value={filters.track} onChange={(value) => setFilters({ ...filters, track: value as ResourceFilters["track"] })}>
          <option value="ALL">All</option>
          <option value="CALC_BC">AP Calculus BC</option>
          <option value="PRECALC_READINESS">AP Precalculus Readiness</option>
        </Select>
        <Select label="Unit" value={filters.unit} onChange={(value) => setFilters({ ...filters, unit: value })}>
          <option value="ALL">All</option>
          {Array.from({ length: 10 }, (_, index) => index + 1).map((unit) => (
            <option key={unit} value={String(unit)}>
              Unit {unit}
            </option>
          ))}
        </Select>
        <Select label="Provider" value={filters.provider} onChange={(value) => setFilters({ ...filters, provider: value })}>
          <option value="ALL">All</option>
          {providers.map((provider) => (
            <option key={provider} value={provider}>
              {provider}
            </option>
          ))}
        </Select>
        <div className="grid gap-2">
          <Toggle label="YouTube playlists only" checked={filters.youtubeOnly} onChange={(value) => setFilters({ ...filters, youtubeOnly: value })} />
          <Toggle label="Practice sites only" checked={filters.practiceOnly} onChange={(value) => setFilters({ ...filters, practiceOnly: value })} />
          <Toggle label="Official only" checked={filters.officialOnly} onChange={(value) => setFilters({ ...filters, officialOnly: value })} />
          <Toggle label="Reddit-recommended only" checked={filters.redditOnly} onChange={(value) => setFilters({ ...filters, redditOnly: value })} />
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {filtered.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            watched={snapshot.resourceProgress[resource.id]}
            onWatchedChange={actions.setResourceWatched}
          />
        ))}
      </section>
    </main>
  );
}

function Select({ label, value, onChange, children }: { label: string; value: string; onChange: (value: string) => void; children: ReactNode }) {
  return (
    <label className="grid gap-1 text-xs font-black uppercase tracking-[0.12em] text-[color:var(--muted)]">
      {label}
      <select className="field text-sm normal-case tracking-normal text-[color:var(--foreground)]" value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
    </label>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 rounded-lg border border-[color:var(--line)] bg-[#fff8e8] px-3 py-2 text-sm font-black">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-4 w-4 accent-[color:var(--green)]" />
      {label}
    </label>
  );
}
