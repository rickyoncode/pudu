import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';

interface AudioPlayerProps {
  url: string;
  title: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ url, title }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', () => setIsPlaying(false));
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
    };
  }, []);

  return (
    <div className="bg-stone-900/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl">
      <audio ref={audioRef} src={url} loop />
      
      <div className="flex items-center gap-4 mb-4">
        <div className="flex-1">
          <p className="text-stone-400 text-xs uppercase tracking-widest mb-1">El Reproductor del Alma</p>
          <h3 className="text-white font-medium">{title}</h3>
        </div>
        <Volume2 className="text-stone-500 w-5 h-5" />
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={togglePlay}
          className="w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center text-black hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-emerald-500/20"
        >
          {isPlaying ? <Pause fill="currentColor" /> : <Play className="ml-1" fill="currentColor" />}
        </button>

        <div className="flex-1 h-1.5 bg-stone-800 rounded-full overflow-hidden relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-emerald-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
          />
        </div>
      </div>
    </div>
  );
};
