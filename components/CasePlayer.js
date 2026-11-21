'use client';

import { useState } from 'react';
import Image from 'next/image';
import YouTubePlayer from './YouTubePlayer';

// Shows a lightweight poster first; YouTube only loads when the visitor presses play.
export default function CasePlayer({ project, poster }) {
  const [playing, setPlaying] = useState(false);
  const portrait = project.c === 'sf';

  if (playing) {
    return (
      <div className={`case-player ${portrait ? 'is-portrait' : 'is-landscape'}`}>
        <YouTubePlayer videoId={project.y} title={project.t} frameClassName="case-screen" />
      </div>
    );
  }

  return (
    <div className={`case-player ${portrait ? 'is-portrait' : 'is-landscape'}`}>
      <button type="button" className="case-poster" onClick={() => setPlaying(true)} aria-label={`Play video: ${project.t}`}>
        <Image src={poster} alt="" fill priority sizes={portrait ? '(max-width: 700px) 80vw, 380px' : '(max-width: 900px) 92vw, 60vw'} />
        <span className="case-play"><span className="small-play" aria-hidden="true" /> Play</span>
      </button>
    </div>
  );
}
