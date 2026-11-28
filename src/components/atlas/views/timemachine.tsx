"use client";

// The Time Machine — one slider, every dated moment the atlas records.
// Each entry's "at a past year" snapshots are gathered onto a single track:
// choose a year and read the whole atlas as it stood then. The histogram
// shows where the record is dense; the jump buttons step between years
// that actually hold content.

import { useEffect, useMemo, useState } from "react";
import { entities, categoryForKind } from "@/data";
import type { Entity } from "@/data/types";
import type { YearSnapshot } from "@/data/types";
import { PageHeader, SectionHeader, EmptyState } from "../kit";

interface Row {
  e: Entity;
  snap: YearSnapshot;
}

export function TimeMachineView({ initial }: { initial?: number }) {
  const { byYear, minYear, maxYear } = useMemo(() => {
    const byYear = new Map<number, Row[]>();
    let min = 99999;
    let max = 0;
    for (const e of entities) {
      for (const h of e.history ?? []) {
        min = Math.min(min, h.year);
        max = Math.max(max, h.year);
        const arr = byYear.get(h.year) ?? [];
        arr.push({ e, snap: h });
        byYear.set(h.year, arr);
      }
      const fy = e.extras?.foundingYear;
      if (fy != null) {
        min = Math.min(min, fy);
        max = Math.max(max, fy);
      }
    }
    return { byYear, minYear: min, maxYear: max };
  }, []);

  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState<number>(initial ?? Math.min(currentYear, maxYear));
  const rows = byYear.get(year) ?? [];

  // countries founded this year
  const founded = useMemo(
    () => entities.filter((e) => e.extras?.foundingYear === year && e.kind === "country"),
    [year],
  );

  const yearsWith = useMemo(() => Array.from(byYear.keys()).sort((a, b) => a - b), [byYear]);
  const histogram = useMemo(() => {
    const bins = 96;
    const span = maxYear - minYear || 1;
    const arr = new Array(bins).fill(0) as number[];
    for (const y of yearsWith) arr[Math.min(bins - 1, Math.floor(((y - minYear) / span) * bins))]++;
    return arr;
  }, [yearsWith, minYear, maxYear]);

  const jump = (dir: 1 | -1) => {
    if (dir === 1) {
      const next = yearsWith.find((y) => y > year);
      if (next != null) setYear(next);
    } else {
      const prev = yearsWith.filter((y) => y < year).pop();
      if (prev != null) setYear(prev);
    }
  };

  // keyboard stepping
  useEffect(() => {
    const fn = (ev: KeyboardEvent) => {
      if (ev.key === "ArrowLeft") jump(-1);
      if (ev.key === "ArrowRight") jump(1);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year, yearsWith]);

  const sortedRows = useMemo(
    () => rows.slice().sort((a, b) => (a.e.kind === "country" ? -1 : 0) - (b.e.kind === "country" ? -1 : 0) || a.e.name.localeCompare(b.e.name)),
    [rows],
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Connections"
        title="The Time Machine"
        trail={[{ label: "Home", to: "home" }, { label: "Time Machine" }]}
      >
        <p className="mt-4 max-w-3xl text-[1.0625rem] leading-relaxed text-muted-foreground">
          Every dated moment in the atlas on one track. Choose a year and the page gathers the
          entries' own past-year records for that moment — what each held then, and what it held
          instead. Use the jump buttons to step between years that carry content; the arrows work
          too.
        </p>
      </PageHeader>

      <SectionHeader title="Choose a Year">
        <div className="card-warm p-6">
          {/* histogram */}
          <svg viewBox="0 0 960 56" className="w-full" aria-hidden>
            {histogram.map((c, i) => {
              const w = 960 / histogram.length;
              const h = Math.min(44, 6 + c * 9);
              const binYear = Math.round(minYear + (i / histogram.length) * (maxYear - minYear));
              const active = Math.abs(binYear - year) < (maxYear - minYear) / histogram.length;
              return (
                <rect
                  key={i}
                  x={i * w}
                  y={52 - h}
                  width={Math.max(2, w - 1.2)}
                  height={h}
                  rx={1.5}
                  fill={active ? "var(--brand)" : "var(--muted-foreground)"}
                  fillOpacity={active ? 0.9 : c === 0 ? 0.12 : 0.35}
                />
              );
            })}
          </svg>
          <input
            type="range"
            min={minYear}
            max={maxYear}
            value={year}
            onChange={(ev) => setYear(Number(ev.target.value))}
            aria-label="Year on the atlas timeline"
            className="mt-2 w-full accent-[var(--brand)]"
          />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button onClick={() => jump(-1)} className="rounded-lg border border-border bg-card px-3 py-2 text-[0.82rem] font-semibold hover:bg-secondary">
                ← Earlier moment
              </button>
              <button onClick={() => jump(1)} className="rounded-lg border border-border bg-card px-3 py-2 text-[0.82rem] font-semibold hover:bg-secondary">
                Later moment →
              </button>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[2.4rem] font-bold leading-none text-brand">{year}</span>
              <span className="text-[0.8rem] text-muted-foreground">
                {rows.length === 0 ? "no dated record" : `${rows.length} record${rows.length > 1 ? "s" : ""}`}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setYear(Math.min(currentYear, maxYear))}
                className="rounded-lg border border-border bg-card px-3 py-2 text-[0.82rem] font-semibold hover:bg-secondary"
              >
                Present
              </button>
              <span className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                {minYear}–{maxYear}
              </span>
            </div>
          </div>
        </div>
      </SectionHeader>

      {rows.length === 0 && founded.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="A quiet year in the record"
            body={`The atlas holds no dated snapshot at ${year}. Step to an earlier or later moment, or browse an entry's own "At a Past Year" section.`}
          />
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {founded.length > 0 && (
            <SectionHeader title={`Founded in ${year}`} count={founded.length}>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {founded.map((e) => (
                  <a key={e.id} href={`#/entry/${e.id}`} className="card-warm hover-lift block p-4">
                    <div className="eyebrow mb-1.5">{categoryForKind(e.kind).kindLabel} · born {year}</div>
                    <h3 className="font-display text-[1.05rem] font-bold">{e.name}</h3>
                  </a>
                ))}
              </div>
            </SectionHeader>
          )}
          {sortedRows.length > 0 && (
            <SectionHeader title={`The atlas at ${year}`} count={sortedRows.length}>
              <div className="grid gap-4 md:grid-cols-2">
                {sortedRows.map(({ e, snap }) => (
                  <article key={`${e.id}-${snap.year}`} className="card-warm hover-lift p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <a href={`#/entry/${e.id}`} className="font-display text-[1.15rem] font-bold hover:text-brand">{e.name}</a>
                      <span className="pill">{categoryForKind(e.kind).kindLabel}</span>
                    </div>
                    <h3 className="mt-1.5 text-[0.95rem] font-bold text-brand">{snap.headline}</h3>
                    {snap.lead && <p className="mt-2 text-[0.85rem] leading-relaxed text-muted-foreground">{snap.lead}</p>}
                    <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                      {snap.facts.slice(0, 4).map((f, i) => (
                        <div key={i}>
                          <dt className="text-[0.68rem] font-bold uppercase tracking-[0.1em] text-muted-foreground">{f.label}</dt>
                          <dd className="mt-0.5 text-[0.85rem] font-semibold">{f.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <a href={`#/entry/${e.id}`} className="mt-3 inline-block text-[0.8rem] font-semibold text-brand hover:underline">
                      Read the entry →
                    </a>
                  </article>
                ))}
              </div>
            </SectionHeader>
          )}
        </div>
      )}
    </div>
  );
}
