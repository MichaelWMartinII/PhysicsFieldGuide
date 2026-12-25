'use client';

import Link from 'next/link';
import { useState } from 'react';
import { tracks, trackFor, ink } from '@/lib/tracks';
import { toggleTheme } from '@/lib/theme';
import { useChapterPath } from '@/lib/useChapterPath';

const tools = [
  { href: '/search', label: 'Search', hint: '⌘K' },
  { href: '/roadmap', label: 'Roadmap' },
  { href: '/map', label: 'Concept map' },
  { href: '/equations', label: 'Equations' },
  { href: '/constants', label: 'Constants' },
];

export default function CurriculumNav() {
  const pathname = useChapterPath();
  const current = trackFor(pathname)?.id;
  // The subject being read is open; anything else the reader opens or closes is remembered here
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const [mobileOpen, setMobileOpen] = useState(false);
  const close = () => setMobileOpen(false);

  return (
    <>
      <button className="nav-menu" onClick={() => setMobileOpen(true)} aria-label="Open contents" aria-expanded={mobileOpen}>
        <span /><span /><span />
      </button>
      {mobileOpen && <div className="nav-backdrop" onClick={close} />}

      <nav className={mobileOpen ? 'nav nav-open' : 'nav'} aria-label="Contents">
        <div className="nav-band">
          <Link href="/" onClick={close}>
            <span>Physics</span>
            <small>A Field Guide</small>
          </Link>
          <button className="nav-close" onClick={close} aria-label="Close contents">✕</button>
        </div>

        <ul className="nav-tools">
          {tools.map(({ href, label, hint }) => (
            <li key={href}>
              <Link href={href} onClick={close} aria-current={pathname === href ? 'page' : undefined}>
                {label}{hint && <kbd>{hint}</kbd>}
              </Link>
            </li>
          ))}
        </ul>

        {tracks.map((track) => {
          const open = toggled[track.id] ?? track.id === current;
          return (
            <section key={track.id} className="nav-track" style={{ '--track': track.color, '--track-ink': ink(track.color) } as React.CSSProperties}>
              <button onClick={() => setToggled((t) => ({ ...t, [track.id]: !open }))} aria-expanded={open}>
                {track.title}
                <span aria-hidden="true">{open ? '−' : '+'}</span>
              </button>
              {open && track.levels.map((level) => (
                <div key={level.label}>
                  {track.levels.length > 1 && <h3>{level.label}</h3>}
                  {level.topics.map((topic) => topic.built
                    ? <Link key={topic.id} href={topic.href} onClick={close} aria-current={pathname === topic.href ? 'page' : undefined}>{topic.title}</Link>
                    : <span key={topic.id}>{topic.title} (planned)</span>)}
                </div>
              ))}
            </section>
          );
        })}

        <button className="nav-theme" onClick={toggleTheme}>
          <span className="if-paper">Switch to night</span>
          <span className="if-night">Switch to paper</span>
        </button>
      </nav>
    </>
  );
}
