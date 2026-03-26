/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-[#0ff] font-mono overflow-hidden flex flex-col relative uppercase selection:bg-[#f0f] selection:text-black">
      {/* Static Noise & Scanlines */}
      <div 
        className="pointer-events-none fixed inset-0 z-50 opacity-10" 
        style={{ 
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' 
        }} 
      />
      <div className="pointer-events-none fixed inset-0 z-40 scanlines" />

      {/* Header */}
      <header className="relative z-10 flex flex-col items-center justify-center pt-8 pb-4 screen-tear border-b-4 border-[#f0f] mb-4 bg-black">
        <h1 className="text-6xl font-bold tracking-widest glitch-text text-[#0ff]" data-text="SYS.SNAKE_PROTOCOL">
          SYS.SNAKE_PROTOCOL
        </h1>
        <div className="flex items-center gap-4 text-3xl font-bold tracking-widest mt-2 bg-[#f0f] text-black px-4 py-1">
          <span>DATA_YIELD:</span>
          <span>{score.toString().padStart(4, '0')}</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pb-40">
        <SnakeGame onScoreUpdate={setScore} />
      </main>

      {/* Footer / Music Player */}
      <footer className="fixed bottom-0 left-0 right-0 z-20 p-4 flex justify-center border-t-4 border-[#0ff] bg-black">
        <MusicPlayer />
      </footer>
    </div>
  );
}
