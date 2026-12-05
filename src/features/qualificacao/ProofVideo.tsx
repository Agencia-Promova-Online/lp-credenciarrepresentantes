import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

type ProofVideoProps = {
  src: string;
  label: string;
  className?: string;
};

/** Player simples e reutilizável (intro e funil). Pausa os outros vídeos ao dar play. */
export default function ProofVideo({ src, label, className }: ProofVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      document.querySelectorAll('video').forEach((other) => {
        if (other !== video) other.pause();
      });
      void video.play();
    } else {
      video.pause();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? `Pausar ${label}` : `Reproduzir ${label}`}
      className={`qa-focus-ring group relative block overflow-hidden rounded-2xl border border-[var(--qa-border)] bg-black ${
        className ?? ''
      }`}
    >
      <video
        ref={videoRef}
        src={src}
        preload="metadata"
        playsInline
        className="h-full w-full object-cover"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <span
        className={`qa-video-overlay absolute inset-0 flex items-center justify-center bg-black/40 ${
          playing ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
        }`}
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--qa-gold-500)] text-[#0d0d0d]">
          {playing ? (
            <Pause className="h-6 w-6" />
          ) : (
            <Play className="h-6 w-6 translate-x-0.5" />
          )}
        </span>
      </span>
    </button>
  );
}
