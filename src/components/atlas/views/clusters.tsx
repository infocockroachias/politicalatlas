"use client";

// The Cluster Atlas — the same 269 entries arranged as domain clusters:
// one disc per domain, entries ringed by connectivity, positions computed
// deterministically (no physics, no randomness at runtime). Hover a cluster
// to lift it out; click any entry to read it.

import { useMemo, useState } from "react";
import { entities, categories, stats } from "@/data";
import type { Entity } from "@/data/types";
import { PageHeader } from "../kit";

const KIND_COLOR: Record<string, string> = {
  country: "#C91C1C",
  system: "#1D4ED8",
  mechanism: "#0F766E",
  policy: "#7C3AED",
  ideology: "#B45309",
  concept: "#DB2777",
  document: "#64748B",
  institution: "#15803D",
  figure: "#CA8A04",
  event: "#0891B2",
  movement: "#EA580C",
};

const WIDTH = 1200;
const HEIGHT = 820;

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

interface Placed {
  e: Entity;
  x: number;
  y: number;
  r: number;
  degree: number;
  kind: string;
  cluster: string;
  clusterName: string;
}

// largest-empty-position packing: each entity takes the next slot on the
// lowest free ring around its cluster anchor, angle seeded by its id
function packRing(items: Entity[], cx: number, cy: number, baseGap: number, seedPhase: number, degrees: Map<string, number>) {
  const out: { x: number; y: number; r: number; e: Entity }[] = [];
  let ring = 1;
  let slot = 0;
  for (const e of items) {
    const deg = degrees.get(e.id) ?? 0;
    const r = 5.5 + Math.sqrt(deg) * 2.2;
    const perRing = Math.max(6, Math.floor((2 * Math.PI * (ring * baseGap)) / (r * 2.55)));
    if (slot >= perRing) {
      ring++;
      slot = 0;
    }
    const h = hashString(e.id);
    const jitter = ((h % 100) / 100 - 0.5) * (Math.PI / perRing);
    const angle = seedPhase + (slot / perRing) * Math.PI * 2 + jitter;
    const dist = ring * baseGap;
    out.push({ x: cx + Math.cos(angle) * dist, y: cy + Math.sin(angle) * dist, r, e });
    slot++;
  }
  return out;
}

export function ClustersView() {
  const [hover, setHover] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);

  const degrees = useMemo(() => {
    const m = new Map<string, number>();
    for (const e of entities) {
      const d = (e.relations ?? []).length;
      m.set(e.id, d);
      for (const r of e.relations ?? []) m.set(r.to, (m.get(r.to) ?? 0) + 1);
    }
    return m;
  }, []);

  const clusters = useMemo(() => {
    const withKinds = categories.map((c) => ({
      ...c,
      items: entities.filter((e) => e.kind === c.kind).sort((a, b) => (degrees.get(b.id) ?? 0) - (degrees.get(a.id) ?? 0)),
    }));
    withKinds.sort((a, b) => b.items.length - a.items.length);

    // mosaic layout: rows of 4 / 4 / 3, largest clusters first — every
    // cluster disc is guaranteed to fit inside its cell
    const cols = 4;
    const cellW = WIDTH / cols;
    const cellH = HEIGHT / 3;
    const anchors: { x: number; y: number; cellW: number; cellH: number; c: (typeof withKinds)[number] }[] = [];
    withKinds.forEach((c, i) => {
      const row = Math.floor(i / cols);
      const col = i % cols;
      anchors.push({ x: cellW * col + cellW / 2, y: cellH * row + cellH / 2 + 14, cellW, cellH, c });
    });

    const placed: Placed[] = [];
    const hulls: { x: number; y: number; r: number; kind: string; id: string; name: string; count: number }[] = [];
    anchors.forEach((a, ci) => {
      const baseGap = Math.min(24, Math.max(13, Math.sqrt(a.c.items.length) * 3.1));
      const packed = packRing(a.c.items, a.x, a.y, baseGap, ci * 1.0472, degrees);
      const maxDist = packed.reduce((m, p) => Math.max(m, Math.sqrt((p.x - a.x) ** 2 + (p.y - a.y) ** 2)), 0);
      const maxR = packed.reduce((m, p) => Math.max(m, p.r), 0);
      const hullR = maxDist + maxR + 16;
      hulls.push({ x: a.x, y: a.y, r: hullR, kind: a.c.kind, id: a.c.id, name: a.c.name, count: a.c.items.length });
      for (const p of packed)
        placed.push({
          e: p.e,
          x: p.x,
          y: p.y,
          r: p.r,
          degree: degrees.get(p.e.id) ?? 0,
          kind: a.c.kind,
          cluster: a.c.id,
          clusterName: a.c.name,
        });
    });
    return { placed, hulls, withKinds };
  }, [degrees]);

  const dimmed = (clusterId: string) => (focus || hover) && focus !== clusterId && hover !== clusterId;
  const lifted = (clusterId: string) => focus === clusterId || hover === clusterId;

  const clusterCounts = clusters.withKinds.map((c) => ({
    id: c.id,
    name: c.name,
    kindLabel: c.kindLabel,
    kind: c.kind,
    count: c.items.length,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Connections"
        title="The Cluster Atlas"
        trail={[{ label: "Home", to: "home" }, { label: "Cluster Atlas" }]}
      >
        <p className="mt-4 max-w-3xl text-[1.0625rem] leading-relaxed text-muted-foreground">
          The same {stats.entries} entries as {clusterCounts.length} domain clusters — each entry
          ringed outward by how connected it is, so the most-cited members of a domain sit nearest
          its centre. Hover a cluster to lift it; click a disc to open it.
        </p>
      </PageHeader>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="block h-[640px] w-full select-none sm:h-[720px]"
          role="img"
          aria-label="Cluster map of the atlas: eleven domain clusters, entries ringed by connectivity"
        >
          {clusters.hulls.map((h) => {
            const color = KIND_COLOR[h.kind] ?? "#64748B";
            const on = lifted(h.id);
            const dim = dimmed(h.id);
            const labelAbove = h.y - h.r - 12 > 8;
            return (
              <g key={h.id} opacity={dim ? 0.16 : 1} onPointerEnter={() => setHover(h.id)} onPointerLeave={() => setHover((x) => (x === h.id ? null : x))}>
                <circle
                  cx={h.x}
                  cy={h.y}
                  r={h.r}
                  fill={color}
                  fillOpacity={on ? 0.15 : 0.07}
                  stroke={color}
                  strokeOpacity={on ? 0.65 : 0.22}
                  strokeWidth={on ? 2 : 1}
                  style={{ cursor: "pointer" }}
                  onClick={() => setFocus((f) => (f === h.id ? null : h.id))}
                />
                <text
                  x={h.x}
                  y={labelAbove ? h.y - h.r - 8 : h.y + h.r + 16}
                  textAnchor="middle"
                  fontSize={14}
                  fontWeight={700}
                  style={{ paintOrder: "stroke", stroke: "var(--card)", strokeWidth: 4 }}
                  className="fill-current text-foreground"
                >
                  {h.name}
                </text>
                <text
                  x={h.x}
                  y={(labelAbove ? h.y - h.r - 8 : h.y + h.r + 16) + 13}
                  textAnchor="middle"
                  fontSize={10.5}
                  style={{ paintOrder: "stroke", stroke: "var(--card)", strokeWidth: 3 }}
                  className="fill-current text-muted-foreground"
                >
                  {h.count} entries
                </text>
              </g>
            );
          })}
          {clusters.placed.map((p) => {
            const color = KIND_COLOR[p.kind] ?? "#64748B";
            const dim = dimmed(p.cluster);
            const on = lifted(p.cluster);
            return (
              <g key={p.e.id} opacity={dim ? 0.14 : 1}>
                <a href={`#/entry/${p.e.id}`}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={p.r}
                    fill={color}
                    fillOpacity={on ? 0.95 : 0.72}
                    stroke="var(--card)"
                    strokeWidth={0.8}
                  >
                    <title>{`${p.e.name} — ${p.clusterName}`}</title>
                  </circle>
                  {(p.degree >= 16 || p.r > 12) && (
                    <text
                      x={p.x}
                      y={p.y + p.r + 9}
                      textAnchor="middle"
                      fontSize={8.6}
                      fontWeight={600}
                      style={{ paintOrder: "stroke", stroke: "var(--card)", strokeWidth: 2.4 }}
                      className="fill-current text-foreground"
                    >
                      {p.e.name.length > 20 ? p.e.name.slice(0, 19) + "…" : p.e.name}
                    </text>
                  )}
                </a>
              </g>
            );
          })}
        </svg>
      </div>

      {/* legend / jump rail */}
      <div className="mt-6 flex flex-wrap gap-1.5">
        {clusterCounts.map((c) => (
          <button
            key={c.id}
            onClick={() => setFocus((f) => (f === c.id ? null : c.id))}
            aria-pressed={focus === c.id}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.78rem] font-semibold transition-colors ${
              focus === c.id ? "border-transparent text-white" : "border-border bg-card hover:bg-secondary"
            }`}
            style={focus === c.id ? { background: KIND_COLOR[c.kind] } : undefined}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: KIND_COLOR[c.kind] }} aria-hidden />
            {c.name}
            <span className={focus === c.id ? "text-white/75" : "text-muted-foreground/75"}>{c.count}</span>
          </button>
        ))}
        {focus && (
          <button onClick={() => setFocus(null)} className="rounded-full border border-border px-2.5 py-1 text-[0.78rem] font-semibold text-muted-foreground hover:bg-secondary">
            Show all
          </button>
        )}
      </div>
      <p className="mt-4 max-w-3xl text-[0.8125rem] leading-relaxed text-muted-foreground">
        Position is layout, not geography: the rings say how connected an entry is within its
        domain, nothing more. The map is drawn from the same recorded relations as the{" "}
        <a href="#/graph" className="font-semibold text-brand hover:underline">Graph Map</a> — here
        the physics is replaced by fixed rings so the domain structure stays legible.
      </p>
    </div>
  );
}
