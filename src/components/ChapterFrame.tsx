'use client';

import type { CSSProperties, ReactNode } from 'react';
import { trackFor } from '@/lib/tracks';
import { useChapterPath } from '@/lib/useChapterPath';
import TrackPlate from './TrackPlate';

/** Gives a chapter its subject's colour (--track) and drawing. */
export default function ChapterFrame({ children }: { children: ReactNode }) {
  const track = trackFor(useChapterPath());
  return (
    <div className="chapter-frame" style={track && ({ '--track': track.color } as CSSProperties)}>
      {track && <div className="chapter-band"><TrackPlate id={track.id} /></div>}
      {children}
    </div>
  );
}
