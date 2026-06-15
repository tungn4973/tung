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
  const handleLikeToggle = () => {
    if (isLiked) {
      setLikes((prev) => prev - 1);
    } else {
      setLikes((prev) => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  return (
    <div className="snap-start w-full h-full flex justify-center items-center bg-black relative border-b border-zinc-900">
      {/* Khung video cố định tỉ lệ 9:16 chuẩn short-video */}
      <div className="relative w-full h-full max-w-[calc(100vh*9/16)] max-h-screen bg-zinc-950 flex items-center">
        
        <video
          ref={videoRef}
          src={video.videoUrl}
          loop
          muted // Khuyến khích để muted vì trình duyệt thường chặn autoplay có tiếng
          playsInline
          onClick={handleVideoClick}
          className="w-full h-full object-cover cursor-pointer"
        />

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
              className={`w-12 h-12 rounded-full flex items-center justify-center bg-zinc-800/60 backdrop-blur-md text-xl transition-all duration-300 active:scale-75 ${
                isLiked ? 'text-red-500 scale-110' : 'text-white'
              }`}
            >
              ❤️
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