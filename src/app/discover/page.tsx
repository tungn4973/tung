import React from 'react';
import Navigation from '@/components/Navigation';
import Link from 'next/link';
import { MOCK_VIDEOS } from '@/data/mockVideos';

export default function DiscoverPage() {
  return (
    <main className="bg-black min-h-screen text-white flex flex-col md:flex-row">
      <Navigation />

      <div className="flex-1 md:pl-64 p-6 pb-24 md:pb-6">
        <h1 className="text-2xl font-bold mb-4">Khám phá</h1>
        <p className="text-sm text-zinc-300 mb-6">Danh sách video nổi bật</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_VIDEOS.map((video) => (
            <div key={video.id} className="bg-zinc-900 rounded-lg overflow-hidden hover:bg-zinc-800 transition-colors cursor-pointer">
              <div className="relative h-40 bg-black">
                <video
                  src={video.videoUrl}
                  className="w-full h-full object-cover"
                  muted
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-sm">@{video.authorName}</h3>
                <p className="text-xs text-zinc-400 line-clamp-2 mt-1">{video.description}</p>
                <div className="flex text-xs text-zinc-500 mt-3 space-x-4">
                  <span>❤️ {video.likesCount}</span>
                  <span>💬 {video.commentsCount}</span>
                  <span>🔗 {video.sharesCount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
