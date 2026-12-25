'use client';

import { useChapterPath } from '@/lib/useChapterPath';
import { fieldNotes } from '@/lib/fieldNotes';
import { HistoryNote } from './HistoryNote';

export function ChapterFieldNote() {
  const pathname = useChapterPath();
  const note = fieldNotes[pathname];

  if (!note) {
    return null;
  }

  return (
    <div className="chapter-field-note">
      <HistoryNote title={note.title} year={note.year} source={note.source} sourceUrl={note.sourceUrl}>
        {note.body}
      </HistoryNote>
    </div>
  );
}
