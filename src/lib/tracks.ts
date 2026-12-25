import { curriculum, type Topic } from './curriculum';

export interface Track {
  id: string;
  title: string;
  color: string;
  levels: { label: string; topics: Topic[] }[];
}

/** The seven subjects. curriculum.ts lists each one several times, once per level: "Optics", "Optics · Upper Division"… */
export const tracks: Track[] = [];
for (const part of curriculum) {
  const [title, level] = part.title.split(' · ');
  let track = tracks.find((t) => t.title === title);
  if (!track) {
    track = { id: part.id, title, color: part.color, levels: [] };
    tracks.push(track);
  }
  track.levels.push({ label: level ?? 'Foundations', topics: part.topics });
}

export function trackFor(path: string) {
  return tracks.find((t) => t.levels.some((l) => l.topics.some((topic) => topic.href === path)));
}

/** A subject's colour as text: darkened on paper, lightened at night, so it stays readable on both. */
export function ink(color: string) {
  return `color-mix(in oklab, ${color} var(--ink-mix), var(--text-heading))`;
}
