'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { ink } from '@/lib/tracks';
import { LEVELS, roadmap } from '@/lib/roadmap';

const COLUMN = 196;
const LEFT = 118;
const TOP = 78;
const ROW = 50;

type MapNode = {
  id: string;
  lines: string[];
  color: string;
  href?: string;
  built: boolean;
  description: string;
  label: string;
  x: number;
  y: number;
};

type MapEdge = { from: string; to: string };

/** Splits a long name over two lines at the space nearest its middle. */
function twoLines(label: string) {
  if (label.length <= 19) return [label];
  const spaces = [...label.matchAll(/ /g)].map((m) => m.index);
  const cut = spaces.sort((a, b) => Math.abs(a - label.length / 2) - Math.abs(b - label.length / 2))[0];
  return cut === undefined ? [label] : [label.slice(0, cut), label.slice(cut + 1)];
}

/** One column per subject, one band per level: reading down is getting harder. */
function computeLayout() {
  const nodes: MapNode[] = [];
  const edges: MapEdge[] = [];
  const bands: { label: string; y: number; height: number }[] = [];
  let y = TOP;
  for (const level of LEVELS) {
    const cells = roadmap.map((track) => track.topics.filter((t) => t.level === level.id));
    const height = Math.max(...cells.map((c) => c.length)) * ROW + 14;
    bands.push({ label: level.label, y, height });
    cells.forEach((topics, column) => topics.forEach((topic, row) => {
      nodes.push({
        id: topic.id,
        label: topic.title,
        lines: twoLines(topic.title),
        color: roadmap[column].color,
        href: topic.href,
        built: Boolean(topic.href),
        description: topic.description,
        x: LEFT + column * COLUMN + 34,
        y: y + 7 + ROW * (row + 0.5),
      });
    }));
    y += height;
  }
  const ids = new Set(nodes.map((n) => n.id));
  for (const track of roadmap) {
    for (const topic of track.topics) {
      for (const from of topic.prereqs ?? []) if (ids.has(from)) edges.push({ from, to: topic.id });
    }
  }
  return { nodes, edges, bands, width: LEFT + roadmap.length * COLUMN, height: y + 10 };
}

/** Within a subject the line bows out to the left of the dots, clear of the names. */
function edgePath(a: MapNode, b: MapNode) {
  const bow = a.x === b.x ? Math.min(12 + Math.abs(b.y - a.y) * 0.06, 34) : 0;
  const mid = (a.y + b.y) / 2;
  return a.x === b.x
    ? `M${a.x},${a.y} C${a.x - bow},${a.y + 14} ${a.x - bow},${b.y - 14} ${b.x},${b.y}`
    : `M${a.x},${a.y} C${a.x},${mid} ${b.x},${mid} ${b.x},${b.y}`;
}

const { nodes, edges, bands, width, height } = computeLayout();
const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

export default function MapPage() {
  const router = useRouter();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; node: MapNode } | null>(null);


  const { prereqIds, dependentIds } = useMemo(() => {
    if (!hoveredId) return { prereqIds: new Set<string>(), dependentIds: new Set<string>() };
    const prereqIds = new Set<string>();
    const dependentIds = new Set<string>();
    for (const e of edges) {
      if (e.to === hoveredId) prereqIds.add(e.from);
      if (e.from === hoveredId) dependentIds.add(e.to);
    }
    return { prereqIds, dependentIds };
  }, [hoveredId]);

  function edgeColor(e: MapEdge): string {
    if (!hoveredId) return 'var(--border2)';
    if ((e.to === hoveredId && prereqIds.has(e.from)) || (e.from === hoveredId && dependentIds.has(e.to))) {
      return e.to === hoveredId ? 'var(--history-accent)' : 'var(--app-accent)';
    }
    return 'var(--border)';
  }

  function edgeWidth(e: MapEdge): number {
    if (!hoveredId) return 1;
    if (e.to === hoveredId || e.from === hoveredId) return 1.8;
    return 0.6;
  }

  function nodeOpacity(n: MapNode): number {
    if (!hoveredId) return n.built ? 1 : 0.62;
    if (n.id === hoveredId) return 1;
    if (prereqIds.has(n.id) || dependentIds.has(n.id)) return 1;
    return 0.25;
  }

  function nodeRadius(n: MapNode): number {
    if (n.id === hoveredId) return 10;
    if (prereqIds.has(n.id) || dependentIds.has(n.id)) return 8;
    return n.built ? 6.5 : 5;
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column', paddingBottom: '5rem' }}>
      <div className="page-header" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
        <div style={{ fontFamily: 'var(--sans)', fontSize: '0.84rem', fontWeight: 700, color: 'var(--muted)', marginBottom: '0.3rem' }}>
          Reference
        </div>
        <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-heading)', fontFamily: 'var(--serif)' }}>
          Physics Concept Map
        </h1>
        <p style={{ margin: '0.3rem 0 0', fontSize: '0.92rem', color: 'var(--muted)', fontFamily: 'var(--sans)' }}>
          Hover over a topic to see prerequisites <span style={{ color: 'var(--history-accent)' }}>●</span> and dependents <span style={{ color: 'var(--app-accent)' }}>●</span> &nbsp;·&nbsp; Click to open the chapter &nbsp;·&nbsp; Faded topics are planned
        </p>
      </div>

      {/* Mobile fallback — shown instead of SVG on small screens */}
      <div className="map-mobile-fallback" style={{ display: 'none', padding: '2rem 1.25rem', fontFamily: 'var(--sans)' }}>
        <p style={{ fontSize: '1.01rem', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
          The concept map is an interactive map designed for bigger screens. It shows how every topic in the curriculum connects to its prerequisites.
        </p>
        <p style={{ fontSize: '1.01rem', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
          On mobile, the <a href="/roadmap" style={{ color: 'var(--def-accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>curriculum roadmap</a> gives you the same overview in a format that works here.
        </p>
        <a
          href="/roadmap"
          style={{
            display: 'inline-block',
            padding: '0.6rem 1.25rem',
            borderRadius: '6px',
            border: '1px solid var(--def-accent)',
            color: 'var(--def-accent)',
            textDecoration: 'none',
            fontSize: '0.95rem',
            fontWeight: 600,
          }}
        >
          View curriculum roadmap →
        </a>
      </div>

      {/* Desktop SVG map */}
      <div className="map-desktop-only" style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          style={{ width: '100%', display: 'block' }}
          onMouseLeave={() => { setHoveredId(null); setTooltip(null); }}
        >
          {bands.map((band, i) => (
            <g key={band.label}>
              {i % 2 === 0 && <rect x={0} y={band.y} width={width} height={band.height} fill="var(--surface2)" opacity={0.6} />}
              {band.label.split(' ').map((word, k) => (
                <text key={word} x={16} y={band.y + 30 + k * 18} className="map-level">{word}</text>
              ))}
            </g>
          ))}
          {roadmap.map((track, i) => (
            <text key={track.id} x={LEFT + i * COLUMN + 22} className="map-track" style={{ fill: ink(track.color) }}>
              {twoLines(track.title).map((line, k, all) => (
                <tspan key={line} x={LEFT + i * COLUMN + 22} y={TOP - 14 - (all.length - 1 - k) * 21}>{line}</tspan>
              ))}
            </text>
          ))}

          {/* Edges */}
          {edges.map((e, i) => {
            const na = nodeMap[e.from], nb = nodeMap[e.to];
            if (!na || !nb) return null;
            return (
              <path
                key={i}
                d={edgePath(na, nb)}
                fill="none"
                stroke={edgeColor(e)}
                strokeWidth={edgeWidth(e)}
                strokeLinecap="round"
                style={{ transition: 'stroke 0.15s, stroke-width 0.15s' }}
              />
            );
          })}

          {/* Nodes */}
          {nodes.map(n => (
            <g
              key={n.id}
              transform={`translate(${n.x},${n.y})`}
              style={{ cursor: n.href ? 'pointer' : 'default', opacity: nodeOpacity(n), transition: 'opacity 0.15s' }}
              onMouseEnter={(ev) => {
                setHoveredId(n.id);
                const rect = (ev.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
                const svgW = width, svgH = height;
                const scaleX = rect.width / svgW;
                const scaleY = rect.height / svgH;
                setTooltip({
                  x: rect.left + n.x * scaleX,
                  y: rect.top + n.y * scaleY,
                  node: n,
                });
              }}
              onMouseLeave={() => { setHoveredId(null); setTooltip(null); }}
              onClick={() => { if (n.href) router.push(n.href); }}
              onKeyDown={(e) => { if (n.href && e.key === 'Enter') router.push(n.href); }}
              tabIndex={n.href ? 0 : undefined}
              role={n.href ? 'link' : undefined}
              aria-label={n.href ? n.label : undefined}
            >
              {/* The name is part of the target, not just the dot */}
              <rect x={-14} y={-ROW / 2} width={COLUMN - 24} height={ROW} fill="transparent" />
              <circle
                r={nodeRadius(n)}
                fill={n.color}
                stroke={n.id === hoveredId ? 'var(--text-heading)' : 'transparent'}
                strokeWidth={1.5}
                style={{ transition: 'r 0.12s' }}
              />
              <text className="map-name" style={{ fontWeight: n.id === hoveredId ? 700 : 500 }}>
                {n.lines.map((line, k) => (
                  <tspan key={line} x={15} y={5 + (k - (n.lines.length - 1) / 2) * 17}>{line}</tspan>
                ))}
              </text>
            </g>
          ))}
        </svg>

        {/* Tooltip */}
        {tooltip && (
          <div
            style={{
              position: 'fixed',
              left: Math.min(tooltip.x + 14, window.innerWidth - 260),
              top: tooltip.y + 26,
              background: 'var(--surface2)',
              border: '1px solid var(--border2)',
              borderRadius: '4px',
              padding: '0.55rem 0.8rem',
              maxWidth: 240,
              pointerEvents: 'none',
              zIndex: 50,
              boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
            }}
          >
            <div style={{ fontFamily: 'var(--sans)', fontSize: '0.87rem', fontWeight: 700, color: ink(tooltip.node.color), marginBottom: '0.2rem' }}>
              {tooltip.node.label}
            </div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: '0.88rem', color: 'var(--text)', lineHeight: 1.5 }}>
              {tooltip.node.description}
            </div>
            {!tooltip.node.built && (
              <div style={{ fontFamily: 'var(--sans)', fontSize: '0.84rem', color: 'var(--muted)', marginTop: '0.35rem' }}>
                Planned
              </div>
            )}
            {tooltip.node.built && tooltip.node.href && (
              <div style={{ fontFamily: 'var(--sans)', fontSize: '0.84rem', color: 'var(--muted)', marginTop: '0.35rem' }}>
                Click to open →
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
