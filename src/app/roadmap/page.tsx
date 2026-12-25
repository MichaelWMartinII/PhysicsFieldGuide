import Link from 'next/link';
import { ink } from '@/lib/tracks';
import { roadmap, LEVELS, type Level, type RoadmapTopic } from '@/lib/roadmap';

const LEVEL_ORDER: Level[] = ['hs', 'intro', 'upper', 'grad', 'research'];

function TopicCard({ topic, trackColor }: { topic: RoadmapTopic; trackColor: string }) {
  const card = (
    <div
      className="rounded border p-2.5 text-left w-full transition-colors"
      style={{
        background: topic.href ? `${trackColor}10` : 'var(--surface)',
        borderColor: topic.href ? `${trackColor}77` : 'var(--border2)',
        borderStyle: topic.href ? 'solid' : 'dashed',
      }}
    >
      <div className="flex items-start gap-1.5">
        <div className="flex-1 min-w-0">
          <div
            className="text-[0.95rem] font-semibold leading-tight"
            style={{ color: topic.href ? ink(trackColor) : 'var(--text)' }}
          >
            {topic.title}
            {topic.href && (
              <span className="ml-1.5 text-sm" style={{ color: 'var(--ex-accent)' }}>✓</span>
            )}
          </div>
          <div className="text-[0.84rem] mt-1 leading-snug" style={{ color: 'var(--muted)' }}>
            {topic.description}
          </div>
        </div>
      </div>
    </div>
  );

  if (topic.href) {
    return (
      <Link href={topic.href} className="block road-link">
        {card}
      </Link>
    );
  }
  return card;
}

export default function RoadmapPage() {
  const totalTopics = roadmap.reduce((s, t) => s + t.topics.length, 0);
  const builtTopics = roadmap.reduce((s, t) => s + t.topics.filter((x) => x.href).length, 0);

  return (
    <div className="chapter chapter-wide">
      <div className="chapter-label">Physics Curriculum</div>
      <h1>Complete Learning Roadmap</h1>
      <p className="subtitle">
        From high school foundations to PhD-level research — every major topic in physics and supporting mathematics,
        organized by level and prerequisite chain.
      </p>

      {/* Progress bar */}
      <div className="mb-8 p-4 rounded border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <div className="flex justify-between text-sm  mb-2">
          <span className="font-semibold">Curriculum progress</span>
          <span style={{ color: 'var(--ex-accent)' }}>{builtTopics} of {totalTopics} topics have a chapter</span>
        </div>
        <div className="w-full rounded-full h-2" style={{ background: 'var(--border2)' }}>
          <div
            className="h-2 rounded-full transition-all"
            style={{ width: `${(builtTopics / totalTopics) * 100}%`, background: 'var(--ex-accent)' }}
          />
        </div>
        <div className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
          ✓ has a chapter &nbsp;·&nbsp; dashed outline = planned
        </div>
      </div>

      {/* Grid: columns = levels, rows = tracks */}
      <div className="overflow-x-auto" style={{ fontFamily: 'var(--sans)' }}>
        <table className="w-full border-separate" style={{ borderSpacing: '6px' }}>
          <thead>
            <tr>
              <th className="text-left text-base font-semibold py-1 px-2 w-32" style={{ color: 'var(--muted)' }}>Track</th>
              {LEVELS.map((l) => (
                <th key={l.id} className="text-base font-semibold px-1 py-1 text-left" style={{ color: ink(l.color), minWidth: 150 }}>
                  {l.label}
                  <div className="font-normal" style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>{l.sublabel}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {roadmap.map((track) => (
              <tr key={track.id}>
                <td className="py-1 align-top">
                  <div className="flex items-center gap-1.5 text-base font-bold py-2" style={{ color: ink(track.color) }}>
                    <span className="leading-tight">{track.title}</span>
                  </div>
                </td>
                {LEVEL_ORDER.map((level) => {
                  const cellTopics = track.topics.filter((t) => t.level === level);
                  return (
                    <td key={level} className="align-top py-1">
                      <div className="space-y-1.5">
                        {cellTopics.length === 0 ? (
                          <div className="h-8 rounded border border-dashed" style={{ borderColor: 'var(--border)' }} />
                        ) : (
                          cellTopics.map((topic) => (
                            <TopicCard key={topic.id} topic={topic} trackColor={track.color} />
                          ))
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Prereq note */}
      <div className="mt-8 p-4 rounded border text-sm" style={{ background: 'var(--surface)', borderColor: 'var(--border2)' }}>
        <div style={{ fontFamily: 'var(--sans)', fontSize: '0.84rem', fontWeight: 700, color: 'var(--eq-accent)', marginBottom: '0.6rem' }}>How to use this roadmap</div>
        <ul style={{ color: 'var(--text)', fontSize: '0.99rem', paddingLeft: '1.25rem', lineHeight: 1.7 }}>
          <li>Read left to right within each row — topics progress from high school to cutting-edge research.</li>
          <li>Read down any column for all topics at a given level across all tracks.</li>
          <li>Highlighted cards with a check mark are chapters you can read now.</li>
          <li>Click one to jump directly to that chapter.</li>
        </ul>
      </div>
    </div>
  );
}
