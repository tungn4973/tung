'use client';

import React, { useEffect, useRef, useState } from 'react';
// Nếu file type nằm ở src/types/video.ts
import { VideoData } from '../types/video'; 
interface VideoCardProps {
  video: VideoData;
}

export default function VideoCard({ video }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState<number>(video.likesCount);
  const [isMuted, setIsMuted] = useState(true);

  // 1. Logic xử lý Tự động Play/Pause khi cuộn (Bonus)
  useEffect(() => {
    const currentVideo = videoRef.current;
    if (!currentVideo) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Nếu video nằm trong khung hình > 60%, tự động chạy. Ngược lại thì dừng.
        if (entry.isIntersecting) {
          currentVideo.play().catch(() => {});
          setIsPlaying(true);
        } else {
          currentVideo.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.6 } // Kích hoạt khi 60% diện tích thẻ video hiển thị
    );

    observer.observe(currentVideo);

    return () => {
      observer.unobserve(currentVideo);
    };
  }, []);

  // 2. Logic Click vào video để Play/Pause
  const handleVideoClick = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  // 3. Logic xử lý nút Like (Bonus)
  const handleLikeToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setLikes((prev) => prev + (isLiked ? -1 : 1));
    setIsLiked((v) => !v);
  };

  // 4. Logic xử lý Mute/Unmute
  const handleToggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="snap-start w-full h-full flex justify-center items-center bg-black relative border-b border-zinc-900">
      {/* Khung video cố định tỉ lệ 9:16 chuẩn short-video */}
      <div className="relative w-full h-full max-w-[calc(100vh*9/16)] max-h-screen bg-zinc-950 flex items-center">
        
        <video
          ref={videoRef}
          src={video.videoUrl}
          loop
          muted={isMuted}
          playsInline
          onClick={handleVideoClick}
          className="w-full h-full object-cover cursor-pointer"
        />

        {/* Nút Mute/Unmute (Góc trên phải) */}
        <button
          onClick={handleToggleMute}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center hover:bg-white/50 transition-colors z-20"
          aria-label={isMuted ? 'Bật tiếng' : 'Tắt tiếng'}
        >
          {isMuted ? (
            <span className="text-white text-lg">🔇</span>
          ) : (
            <span className="text-white text-lg">🔊</span>
          )}
        </button>

        {/* Nút Play hiển thị đè lên khi pause */}
        {!isPlaying && (
          <div 
            onClick={handleVideoClick}
            className="absolute inset-0 flex items-center justify-center bg-black/20 cursor-pointer pointer-events-none"
          >
            <span className="text-white text-5xl opacity-80 animate-ping absolute">▶</span>
            <span className="text-white text-5xl opacity-80">▶</span>
          </div>
        )}

        {/* Thông tin tác giả & mô tả (Góc dưới bên trái) */}
        <div className="absolute bottom-20 left-4 text-white right-16 pointer-events-none z-10 drop-shadow-md">
          <h3 className="font-bold text-base md:text-lg">@{video.authorName}</h3>
          <p className="text-sm mt-1 line-clamp-2 font-light">{video.description}</p>
        </div>

        {/* Dải nút tương tác (Bên phải) */}
        <div className="absolute right-4 bottom-24 flex flex-col items-center space-y-6 z-10">
          {/* Nút Like */}
          <div className="flex flex-col items-center">
            <button
              onClick={handleLikeToggle}
              aria-pressed={isLiked}
              className="p-1 text-white transition-colors focus:outline-none"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className={`w-8 h-8 transition-colors ${isLiked ? 'text-red-500' : 'text-white'}`}
                fill={isLiked ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 3.99 4 6.5 4 8.04 4 9.54 4.81 10.4 6.09 11.26 4.81 12.76 4 14.3 4 16.81 4 18.8 6 18.8 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>
            <span className="text-white text-xs mt-1 drop-shadow">{likes}</span>
          </div>

          {/* Nút Comment */}
          <div className="flex flex-col items-center">
            <button className="w-12 h-12 rounded-full flex items-center justify-center bg-zinc-800/60 backdrop-blur-md text-white text-xl hover:bg-zinc-700/60 transition-colors">
              💬
            </button>
            <span className="text-white text-xs mt-1 drop-shadow">{video.commentsCount}</span>
          </div>

          {/* Nút Share */}
          <div className="flex flex-col items-center">
            <button className="w-12 h-12 rounded-full flex items-center justify-center bg-zinc-800/60 backdrop-blur-md text-white text-xl hover:bg-zinc-700/60 transition-colors">
              🔗
            </button>
            <span className="text-white text-xs mt-1 drop-shadow">{video.sharesCount}</span>
          </div>
        </div>

      </div>
    </div>
  );
}