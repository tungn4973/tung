import React from 'react';
import { VideoData } from '@/types/video';
import VideoCard from './VideoCard';

// Mảng Mock Data theo yêu cầu đề bài
const MOCK_VIDEOS: VideoData[] = [
  {
    id: '1',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    authorName: 'big_buck_bunny',
    description: 'Một ngày đẹp trời của chú thỏ béo và những người bạn nghịch ngợm 🐰🍃 #animation #classic',
    likesCount: 1240,
    commentsCount: 89,
    sharesCount: 45,
  },
  {
    id: '2',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4',
    authorName: 'friday_vibe',
    description: 'Cuối tuần rồi! Quẩy lên thôi anh em ơi 🎉✨ #friday #weekend #vibes',
    likesCount: 3500,
    commentsCount: 230,
    sharesCount: 112,
  },
  {
    id: '3',
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    authorName: 'sintel_official',
    description: 'Trailer bộ phim hoạt hình ngắn Sintel đầy cảm xúc độc quyền ⚔️🐉 #sintel #movie #cgi',
    likesCount: 890,
    commentsCount: 42,
    sharesCount: 18,
  }
];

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