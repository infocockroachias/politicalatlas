"use client";

// The Connections Graph Map — the atlas drawn as one force-directed network.
// Pure TypeScript + SVG: a hand-written force simulation (no dependencies).
// Deterministic initial layout (golden-angle spiral keyed on entity id), an
// animated settle unless the reader prefers reduced motion, kind filters,
// search highlighting, pan & zoom, drag, and click-through to entries.

import { useEffect, useMemo, useRef, useState } from "react";
import { entities, relationsTo, categories, categoryForKind, stats } from "@/data";
import type { Entity, EntityKind } from "@/data/types";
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
const HEIGHT = 780;

interface Node {
  e: Entity;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  degree: number;
  kind: string;
  pinned: boolean;
}

interface Edge {
  a: number; // index into nodes
  b: number;
  kind: string;
}

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function buildGraph(): { nodes: Node[]; edges: Edge[] } {
  const idIndex = new Map<string, number>();
  const nodes: Node[] = entities.map((e, i) => {
    idIndex.set(e.id, i);
    // golden-angle spiral, jittered deterministically per id
    const h = hashString(e.id);
    const t = i / Math.max(1, entities.length - 1);
    const angle = i * 2.399963 + (h % 1000) / 1000;
    const radius = 40 + Math.sqrt(t) * 520 + (h % 40);
    return {
      e,
      x: WIDTH / 2 + Math.cos(angle) * radius,
      y: HEIGHT / 2 + Math.sin(angle) * radius,
      vx: 0,
      vy: 0,
      r: 0,
      degree: 0,
      kind: e.kind,
      pinned: false,
    };
  });
  const edges: Edge[] = [];
  entities.forEach((e, i) => {
    for (const rel of e.relations ?? []) {
      const j = idIndex.get(rel.to);
      if (j == null) continue;
      edges.push({ a: i, b: j, kind: rel.kind });
      nodes[i].degree++;
      nodes[j].degree++;
    }
  });
  for (const n of nodes) n.r = 6 + Math.sqrt(n.degree) * 2.6;
  return { nodes, edges };
}

function simulate(nodes: Node[], edges: Edge[], ticks: number, onProgress?: () => void) {
  const n = nodes.length;
  const alpha0 = 0.9;
  for (let t = 0; t < ticks; t++) {
    const alpha = alpha0 * (1 - t / ticks);
    // repulsion (capped pairs via naive loop — n ≈ 270 is fine)
    for (let i = 0; i < n; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < n; j++) {
        const b = nodes[j];
        let dx = a.x - b.x;
        let dy = a.y - b.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1) d2 = 1;
        if (d2 > 260000) continue; // beyond influence range
        const d = Math.sqrt(d2);
        const rep = ((a.r + b.r) * 30 * alpha) / d2;
        const fx = (dx / d) * rep;
        const fy = (dy / d) * rep;
        a.vx += fx;
        a.vy += fy;
        b.vx -= fx;
        b.vy -= fy;
      }
      // gentle centering
      a.vx += (WIDTH / 2 - a.x) * 0.0026 * alpha;
      a.vy += (HEIGHT / 2 - a.y) * 0.003 * alpha;
    }
    // springs
    for (const e of edges) {
      const a = nodes[e.a];
      const b = nodes[e.b];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.max(1, Math.sqrt(dx * dx + dy * dy));
      const target = 98 + (a.r + b.r) * 1.15;
      const k = (d - target) * 0.012 * alpha;
      const fx = (dx / d) * k;
      const fy = (dy / d) * k;
      a.vx += fx;
      a.vy += fy;
      b.vx -= fx;
      b.vy -= fy;
    }
    // integrate
    for (const nd of nodes) {
      if (nd.pinned) {
        nd.vx = 0;
        nd.vy = 0;
        continue;
      }
      nd.vx *= 0.82;
      nd.vy *= 0.82;
      nd.x += Math.max(-26, Math.min(26, nd.vx));
      nd.y += Math.max(-26, Math.min(26, nd.vy));
      if (nd.x < 24) nd.x = 24;
      if (nd.x > WIDTH - 24) nd.x = WIDTH - 24;
      if (nd.y < 24) nd.y = 24;
      if (nd.y > HEIGHT - 24) nd.y = HEIGHT - 24;
    }
    onProgress?.();
  }
}

// ─── View ───────────────────────────────────────────────────────────────────

export function GraphView() {
  const built = useMemo(buildGraph, []);
  const nodesRef = useRef<Node[]>(built.nodes);
  const edgesRef = useRef<Edge[]>(built.edges);
  const [, setTick] = useState(0);
  const [settling, setSettling] = useState(true);
  const [activeKinds, setActiveKinds] = useState<Set<string>>(new Set(Object.keys(KIND_COLOR)));
  const [q, setQ] = useState("");
  const [hover, setHover] = useState<number | null>(null);
  const [viewBox, setViewBox] = useState(`0 0 ${WIDTH} ${HEIGHT}`);
  const dragNode = useRef<number | null>(null);
  const panState = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // the settle: animate ~200 ticks unless reduced motion, then hold still
  useEffect(() => {
    const nodes = nodesRef.current;
    const edges = edgesRef.current;
    if (reduced) {
      simulate(nodes, edges, 240);
      setTick((t) => t + 1);
      setSettling(false);
      return;
    }
    let t = 0;
    let raf = 0;
    const run = () => {
      const steps = 6;
      simulate(nodes, edges, steps);
      t += steps;
      setTick((x) => x + 1);
      if (t < 204) raf = requestAnimationFrame(run);
      else setSettling(false);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const e of entities) m.set(e.kind, (m.get(e.kind) ?? 0) + 1);
    return m;
  }, []);

  const matches = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return null;
    const set = new Set<number>();
    nodesRef.current.forEach((n, i) => {
      if (
        n.e.name.toLowerCase().includes(query) ||
        n.e.lead.toLowerCase().includes(query)
      )
        set.add(i);
    });
    return set;
  }, [q]);

  const visible = (n: Node) => activeKinds.has(n.kind);

  const degreeById = useMemo(() => {
    const m = new Map<string, number>();
    for (const n of nodesRef.current) m.set(n.e.id, n.degree);
    return m;
  }, []);

  // pointer → svg coordinates
  const toSvg = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    const vb = viewBox.split(" ").map(Number);
    return {
      x: vb[0] + ((clientX - rect.left) / rect.width) * vb[2],
      y: vb[1] + ((clientY - rect.top) / rect.height) * vb[3],
    };
  };

  const onNodePointerDown = (i: number) => (ev: React.PointerEvent) => {
    ev.stopPropagation();
    (ev.target as Element).setPointerCapture?.(ev.pointerId);
    dragNode.current = i;
    nodesRef.current[i].pinned = true;
  };

  const onPointerMove = (ev: React.PointerEvent) => {
    if (dragNode.current != null) {
      const p = toSvg(ev.clientX, ev.clientY);
      const nd = nodesRef.current[dragNode.current];
      nd.x = p.x;
      nd.y = p.y;
      nd.vx = 0;
      nd.vy = 0;
      setTick((t) => t + 1);
    } else if (panState.current) {
      const p = panState.current;
      const dx = ((ev.clientX - p.x) / (svgRef.current?.getBoundingClientRect().width ?? WIDTH)) * WIDTH;
      const dy = ((ev.clientY - p.y) / (svgRef.current?.getBoundingClientRect().height ?? HEIGHT)) * HEIGHT;
      const vb = viewBox.split(" ").map(Number);
      setViewBox(`${vb[0] - dx} ${vb[1] - dy} ${vb[2]} ${vb[3]}`);
      panState.current = { x: ev.clientX, y: ev.clientY, vx: 0, vy: 0 };
    }
  };

  const onPointerUp = () => {
    if (dragNode.current != null) {
      nodesRef.current[dragNode.current].pinned = false;
      dragNode.current = null;
      // let the net re-settle briefly
      const nodes = nodesRef.current;
      const edges = edgesRef.current;
      let t = 0;
      const run = () => {
        simulate(nodes, edges, 4);
        t += 4;
        setTick((x) => x + 1);
        if (t < 60) requestAnimationFrame(run);
      };
      requestAnimationFrame(run);
    }
    panState.current = null;
  };

  const onWheel = (ev: React.WheelEvent) => {
    ev.preventDefault();
    const scale = ev.deltaY > 0 ? 1.12 : 0.89;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const vb = viewBox.split(" ").map(Number);
    const mx = vb[0] + ((ev.clientX - rect.left) / rect.width) * vb[2];
    const my = vb[1] + ((ev.clientY - rect.top) / rect.height) * vb[3];
    const w2 = Math.min(WIDTH * 2.4, Math.max(200, vb[2] * scale));
    const h2 = w2 * (HEIGHT / WIDTH);
    setViewBox(`${mx - ((mx - vb[0]) / vb[2]) * w2} ${my - ((my - vb[1]) / vb[3]) * h2} ${w2} ${h2}`);
  };

  const topNodes = useMemo(
    () => nodesRef.current.map((n, i) => ({ n, i })).sort((a, b) => b.n.degree - a.n.degree).slice(0, 24),
    [],
  );

  const showLabel = (n: Node, i: number) =>
    n.degree >= 14 || (matches?.has(i) ?? false) || hover === i || activeKinds.size <= 3;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Connections"
        title="The Graph Map"
        trail={[{ label: "Home", to: "home" }, { label: "Graph Map" }]}
      >
        <p className="mt-4 max-w-3xl text-[1.0625rem] leading-relaxed text-muted-foreground">
          Every entry in the atlas as one network: {stats.entries.toLocaleString()} records joined
          by {stats.sourcedFacts.toLocaleString()} recorded claims. Node size follows how many
          connections an entry holds; colour follows its domain. Drag nodes, pan the canvas, zoom
          with the wheel, and click a node to read the entry.
        </p>
      </PageHeader>

      {/* controls */}
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((c) => {
            const on = activeKinds.has(c.kind);
            return (
              <button
                key={c.id}
                onClick={() =>
                  setActiveKinds((s) => {
                    const next = new Set(s);
                    if (next.has(c.kind)) next.delete(c.kind);
                    else next.add(c.kind);
                    return next.size === 0 ? new Set(Object.keys(KIND_COLOR)) : next;
                  })
                }
                aria-pressed={on}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.75rem] font-semibold transition-colors ${
                  on ? "border-transparent text-white" : "border-border bg-card text-muted-foreground hover:bg-secondary"
                }`}
                style={on ? { background: KIND_COLOR[c.kind] } : undefined}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: on ? "rgba(255,255,255,.7)" : KIND_COLOR[c.kind] }} aria-hidden />
                {c.kindLabel}
                <span className={on ? "text-white/70" : "text-muted-foreground/70"}>{counts.get(c.kind) ?? 0}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Highlight entries…"
            className="w-56 rounded-lg border border-input bg-card px-3 py-2 text-[0.85rem] outline-none focus:ring-2 focus:ring-ring/40"
          />
          <button
            onClick={() => {
              setViewBox(`0 0 ${WIDTH} ${HEIGHT}`);
            }}
            className="whitespace-nowrap rounded-lg border border-border bg-card px-3 py-2 text-[0.8rem] font-semibold hover:bg-secondary"
          >
            Reset view
          </button>
        </div>
      </div>

      {/* canvas */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <svg
          ref={svgRef}
          viewBox={viewBox}
          className="block h-[560px] w-full touch-none select-none sm:h-[640px]"
          role="img"
          aria-label="Force-directed graph of every atlas entry and its recorded relations"
          onWheel={onWheel}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={() => {
            onPointerUp();
            setHover(null);
          }}
          onPointerDown={(ev) => {
            const p = toSvg(ev.clientX, ev.clientY);
            panState.current = { x: ev.clientX, y: ev.clientY, vx: p.x, vy: p.y };
          }}
          style={{ background: "var(--card)" }}
        >
          {/* edges */}
          <g>
            {edgesRef.current.map((e, i) => {
              const a = nodesRef.current[e.a];
              const b = nodesRef.current[e.b];
              if (!visible(a) || !visible(b)) return null;
              const hl = (matches?.has(e.a) ?? false) || (matches?.has(e.b) ?? false) || hover === e.a || hover === e.b;
              return (
                <line
                  key={i}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={hl ? "var(--brand)" : "currentColor"}
                  strokeOpacity={hl ? 0.55 : 0.14}
                  strokeWidth={hl ? 1.4 : 0.8}
                  className="text-foreground"
                />
              );
            })}
          </g>
          {/* nodes */}
          <g>
            {nodesRef.current.map((n, i) => {
              if (!visible(n)) return null;
              const c = KIND_COLOR[n.kind] ?? "#64748B";
              const dim = matches ? !matches.has(i) : false;
              return (
                <g
                  key={n.e.id}
                  transform={`translate(${n.x},${n.y})`}
                  onPointerDown={onNodePointerDown(i)}
                  onPointerEnter={() => setHover(i)}
                  onPointerLeave={() => setHover((h) => (h === i ? null : h))}
                  style={{ cursor: "pointer" }}
                  opacity={dim ? 0.18 : 1}
                >
                  <circle
                    r={n.r}
                    fill={c}
                    fillOpacity={hover === i ? 1 : 0.88}
                    stroke={hover === i ? "var(--brand)" : "transparent"}
                    strokeWidth={2}
                  />
                  {showLabel(n, i) && (
                    <text
                      y={n.r + 10}
                      textAnchor="middle"
                      fontSize={9.5}
                      className="fill-current text-foreground"
                      style={{ fontWeight: 600, paintOrder: "stroke", stroke: "var(--card)", strokeWidth: 2.6 }}
                    >
                      {n.e.name.length > 22 ? n.e.name.slice(0, 21) + "…" : n.e.name}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
          {settling && (
            <text x={18} y={26} fontSize={12} className="fill-current text-muted-foreground" style={{ fontWeight: 600 }}>
              settling the network…
            </text>
          )}
        </svg>
      </div>

      {/* reading rail */}
      <div className="mt-6 grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="card-warm p-5">
          <div className="eyebrow mb-2">The largest hubs</div>
          <p className="mb-3 text-[0.85rem] leading-relaxed text-muted-foreground">
            The entries with the most recorded connections — the atlas's load-bearing walls.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {topNodes.map(({ n }) => (
              <a
                key={n.e.id}
                href={`#/entry/${n.e.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[0.78rem] font-semibold hover:bg-secondary"
              >
                <span className="h-2 w-2 rounded-full" style={{ background: KIND_COLOR[n.kind] }} aria-hidden />
                {n.e.name}
                <span className="text-muted-foreground">{n.degree}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="card-warm p-5">
          <div className="eyebrow mb-2">How to read it</div>
          <ul className="space-y-1.5 text-[0.82rem] leading-relaxed text-muted-foreground">
            <li>· Each dot is one entry; each line is a recorded relation.</li>
            <li>· Size = number of recorded connections for that entry.</li>
            <li>· Drag a dot to pull its corner of the network; drag the canvas to pan; wheel to zoom.</li>
            <li>· Toggle a domain to hide or show its kind of entry.</li>
            <li>· The layout is physics, not meaning: proximity is suggestive, the relations behind the lines are the record.</li>
          </ul>
        </div>
      </div>

      {hover != null && nodesRef.current[hover] && (
        <p className="mt-3 text-[0.8rem] text-muted-foreground">
          <strong>{nodesRef.current[hover].e.name}</strong> — {categoryForKind(nodesRef.current[hover].e.kind).kindLabel},{" "}
          {nodesRef.current[hover].degree} connections, {relationsTo(nodesRef.current[hover].e.id).length} inbound.
        </p>
      )}
    </div>
  );
}
