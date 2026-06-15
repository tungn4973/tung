import Navigation from '@/components/Navigation';
import VideoFeed from '@/components/VideoFeed';

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-white flex flex-col md:flex-row">
      {/* Thanh Menu */}
      <Navigation />
      
      {/* Vùng hiển thị Feed Video (Dịch lùi sang phải trên PC để không bị Sidebar đè) */}
      <div className="flex-1 md:pl-64 pb-16 md:pb-0 flex justify-center items-center">
        <div className="w-full h-screen">
          <VideoFeed />
        </div>
      </div>
    </main>
  );
}