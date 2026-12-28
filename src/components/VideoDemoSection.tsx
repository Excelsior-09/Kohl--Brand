"use client";

import { useRef, useState } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";
import { storeConfig, VideoItem } from "@/config/storeConfig";

function VideoCard({ video }: { video: VideoItem }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      el.muted = false;
      setIsMuted(false);
      el.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
    const el = videoRef.current;
    if (!el || isPlaying) return;
    el.muted = true;
    setIsMuted(true);
    el.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    const el = videoRef.current;
    if (!el || isPlaying) return;
    el.pause();
    el.currentTime = 0.1;
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E8DCD6] overflow-hidden shadow-kohle-sm flex flex-col">
      <div
        onClick={togglePlay}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative aspect-[9/16] w-full bg-[#251916] cursor-pointer group overflow-hidden"
      >
        <video
          ref={videoRef}
          src={`${video.src}#t=0.1`}
          preload="metadata"
          playsInline
          muted={isMuted}
          controls={isPlaying}
          loop
          onEnded={() => setIsPlaying(false)}
          className="w-full h-full object-cover"
        />

        {/* Subtle Top-Start Playable Indicator */}
        {!isPlaying && (
          <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 bg-[#3B2A26]/75 backdrop-blur-xs text-[#FAF7F5] text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/15">
            <span className="w-2 h-2 rounded-full bg-[#C8A464] animate-pulse" />
            <span>فيديو</span>
          </span>
        )}

        {/* Center Play/Pause Overlay (hidden while native controls are active) */}
        {!isPlaying && (
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 pointer-events-none ${
              isHovering ? "bg-black/10 opacity-80" : "bg-black/20 opacity-100"
            }`}
          >
            <span className="w-14 h-14 rounded-full bg-[#FAF7F5]/95 text-[#3B2A26] flex items-center justify-center shadow-lg ring-4 ring-white/25 transition-transform duration-200 group-hover:scale-110">
              <Play className="w-6 h-6 fill-[#3B2A26] ms-0.5" />
            </span>
          </div>
        )}

        {/* Mute Toggle (shown during hover/idle; native controls handle volume when playing) */}
        {!isPlaying && (
          <button
            type="button"
            aria-label={isMuted ? "تشغيل الصوت" : "كتم الصوت"}
            onClick={toggleMute}
            className="absolute bottom-3 end-3 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer z-10"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
        )}
      </div>

      <div className="p-4 text-center space-y-1">
        <h3 className="font-bold text-base text-[#3B2A26]">{video.title}</h3>
        <p className="text-xs text-[#3B2A26]/70">{video.subtitle}</p>
      </div>
    </div>
  );
}

export function VideoDemoSection() {
  return (
    <section id="videos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B2A26]">
          شاهدي النتيجة على أرض الواقع
        </h2>
        <p className="text-sm sm:text-base text-[#3B2A26]/75">
          3 ثوانٍ فقط لرسمة آيلاينر متماثلة بدون أي مجهود.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {storeConfig.videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </section>
  );
}
