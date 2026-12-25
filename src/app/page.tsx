import Link from 'next/link';
import type { CSSProperties } from 'react';
import TrackPlate from '@/components/TrackPlate';
import { ink, tracks } from '@/lib/tracks';

const chapters = tracks.flatMap((t) => t.levels.flatMap((l) => l.topics));
const built = chapters.filter((t) => t.built).length;

export default function Home() {
  return (
    <>
      <header className="cover">
        <TrackPlate id="modern" />
        <div className="cover-inner">
          <h1>Physics<small>A Field Guide</small></h1>
          <p>
            An interactive textbook about matter, motion, energy, light, and the people who figured out how to read them.
          </p>
          <div className="cover-actions">
            <Link href="/mechanics/measurement" className="cover-start">Begin with Chapter 1</Link>
            <Link href="/roadmap">View the full roadmap</Link>
          </div>
        </div>
      </header>

      <div className="home-page">
        <div className="home-intro">
        <p>
          This is a full physics curriculum, structured as a field guide and technical textbook, designed to carry a student
          with no prior exposure through the same material covered in a research-level graduate physics education.
          It is not a summary or a survey. The chapters are meant to be read carefully, worked through, tested, and understood.
        </p>
        </div>

        <h2 className="home-contents">
          Contents <span>{built === chapters.length ? `${built} chapters` : `${built} of ${chapters.length} chapters written`}</span>
        </h2>

        {tracks.map((track) => (
          <section key={track.id} className="home-track" style={{ '--track': track.color, '--track-ink': ink(track.color) } as CSSProperties}>
            <div className="home-plate">
              <h3>{track.title}</h3>
              <TrackPlate id={track.id} />
            </div>
            <div className="home-levels">
              {track.levels.map((level) => (
                <div key={level.label}>
                  <h4>{level.label}</h4>
                  <ul>
                    {level.topics.map((topic) => (
                      <li key={topic.id}>
                        {topic.built ? <Link href={topic.href}>{topic.title}</Link> : <b>{topic.title} (planned)</b>}
                        <span>{topic.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="home-intro home-about">
          <h2>About this guide</h2>
        <p>
          The curriculum is organized into seven tracks: <strong>Classical Mechanics</strong>,{' '}
          <strong>Waves &amp; Oscillations</strong>,{' '}
          <strong>Thermodynamics</strong>,{' '}
          <strong>Electromagnetism</strong>,{' '}
          <strong>Optics</strong>,{' '}
          <strong>Modern Physics</strong>, and{' '}
          <strong>Mathematics for Physics</strong>. Each track spans five
          levels of depth — from a high school introduction through graduate coursework and frontier research topics.
          The full scope is laid out in the{' '}
          <Link href="/roadmap">curriculum roadmap</Link>.
        </p>
        <p>
          What makes physics different from other sciences is that it seeks the smallest possible number
          of fundamental principles from which everything else follows by logical necessity. Newton&apos;s
          three laws govern the motion of every object from a falling apple to a deep-space probe.
          Maxwell&apos;s four equations describe every electromagnetic phenomenon ever observed. The
          Schrödinger equation dictates the behavior of every atom. The ambition of this curriculum is not
          merely to transmit these results — it is to show you <em>how physicists think</em>: how to
          construct a model of a physical system, how to extract predictions from it mathematically, and
          how to confront those predictions against experiment.
        </p>
        <p>
          Each chapter contains formal definitions, theorems, worked examples, and short field notes about
          how the ideas were discovered. Where a concept benefits from visualization, a live interactive
          simulation is embedded directly in the text. Practice exercises include numeric answer checking
          with progressive hints. An AI tutor knows what chapter you are reading and can
          answer questions or work through problems with you. It runs on my own machine, so it is sometimes offline.
        </p>
        </div>
      </div>
    </>
  );
}
