import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  musicUrl?: string;
  title: string;
  artist: string;
  autoplay: boolean;
}

const MusicPlayer = ({ musicUrl, title, artist, autoplay }: MusicPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(!autoplay);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current && musicUrl) {
      audioRef.current.volume = 0.3; // Set volume to 30%
      if (autoplay && !isMuted) {
        audioRef.current.play().catch(() => {
          // Autoplay failed, probably due to browser policy
          setIsPlaying(false);
        });
      }
    }
  }, [musicUrl, autoplay, isMuted]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          console.log('Failed to play audio');
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        setIsMuted(false);
        audioRef.current.play().catch(() => {
          console.log('Failed to play audio');
        });
        setIsPlaying(true);
      } else {
        setIsMuted(true);
        audioRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  if (!musicUrl) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-card elegant-shadow rounded-full p-3 transition-elegant hover:scale-105">
        <div className="flex items-center gap-3">
          <Button
            onClick={toggleMute}
            variant="ghost"
            size="icon"
            className="w-8 h-8 rounded-full"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-charcoal" />
            ) : (
              <Volume2 className="w-4 h-4 text-primary" />
            )}
          </Button>
          
          {!isMuted && (
            <div className="text-xs text-charcoal/70 font-noto max-w-32 truncate">
              {title} - {artist}
            </div>
          )}
        </div>
      </div>

      <audio
        ref={audioRef}
        src={musicUrl}
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />
    </div>
  );
};

export default MusicPlayer;