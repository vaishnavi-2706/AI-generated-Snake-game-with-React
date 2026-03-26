import { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: 'Neon Dreams',
    artist: 'AI Synthwave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Cybernetic Pulse',
    artist: 'Neural Network',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Digital Horizon',
    artist: 'Deep Learning',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://images.unsplash.com/photo-1515630278258-407f66498911?q=80&w=2698&auto=format&fit=crop',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    nextTrack();
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="w-full max-w-2xl bg-black border-4 border-[#f0f] p-4 shadow-[8px_8px_0px_#0ff] flex flex-col gap-4">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="flex justify-between items-center border-b-2 border-[#0ff] pb-2">
        <span className="text-[#0ff] text-xl font-bold">AUDIO_SUBSYSTEM_V1.0</span>
        <span className="text-[#f0f] animate-pulse">STATUS: {isPlaying ? 'ACTIVE' : 'IDLE'}</span>
      </div>

      <div className="flex items-center gap-6">
        {/* Album Art replacement - Glitchy block */}
        <div className="relative w-24 h-24 border-2 border-[#0ff] bg-black shrink-0 flex items-center justify-center overflow-hidden">
           <img
            src={currentTrack.cover}
            alt="cover"
            className="w-full h-full object-cover opacity-50 mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
          {isPlaying && <div className="absolute inset-0 bg-[#f0f] mix-blend-overlay animate-pulse" />}
          <div className="absolute inset-0 scanlines pointer-events-none" />
        </div>

        {/* Track Info */}
        <div className="flex-1 min-w-0 flex flex-col gap-2">
          <div className="bg-[#0ff] text-black px-2 py-1 inline-block w-fit font-bold">
            TRK: {currentTrack.title}
          </div>
          <div className="text-[#f0f] text-lg">
            SRC: {currentTrack.artist}
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-3 mt-2">
            <button
              onClick={toggleMute}
              className="text-[#0ff] hover:text-[#f0f] hover:bg-[#0ff] px-1"
            >
              {isMuted ? '[MUTE]' : '[VOL]'}
            </button>
            <div className="flex-1 h-4 border-2 border-[#0ff] bg-black relative">
              <div
                className="absolute top-0 left-0 h-full bg-[#f0f]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-2">
          <button
            onClick={togglePlay}
            className="px-4 py-2 border-2 border-[#0ff] text-[#0ff] hover:bg-[#0ff] hover:text-black font-bold text-xl"
          >
            {isPlaying ? 'HALT' : 'EXEC'}
          </button>
          <div className="flex gap-2">
            <button
              onClick={prevTrack}
              className="flex-1 px-2 py-1 border-2 border-[#f0f] text-[#f0f] hover:bg-[#f0f] hover:text-black"
            >
              {'<<'}
            </button>
            <button
              onClick={nextTrack}
              className="flex-1 px-2 py-1 border-2 border-[#f0f] text-[#f0f] hover:bg-[#f0f] hover:text-black"
            >
              {'>>'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
