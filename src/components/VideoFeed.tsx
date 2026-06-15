import React from 'react';
import VideoCard from './VideoCard';
import { MOCK_VIDEOS } from '@/data/mockVideos';

export default function VideoFeed() {
  return (
    // snap-y snap-mandatory: Ép màn hình cuộn dừng đúng khấc từng video
    <div className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-black">
      {MOCK_VIDEOS.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}