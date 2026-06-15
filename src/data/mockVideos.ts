import { VideoData } from '@/types/video';

export const MOCK_VIDEOS: VideoData[] = [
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
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    authorName: 'sintel_official',
    description: 'Trailer bộ phim hoạt hình ngắn Sintel đầy cảm xúc độc quyền ⚔️🐉 #sintel #movie #cgi',
    likesCount: 890,
    commentsCount: 42,
    sharesCount: 18,
  }
];
