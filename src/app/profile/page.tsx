import React from 'react';
import Navigation from '@/components/Navigation';

export default function ProfilePage() {
  return (
    <main className="bg-black min-h-screen text-white flex flex-col md:flex-row">
      <Navigation />

      <div className="flex-1 md:pl-64 p-6">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-zinc-800 rounded-full" />
          <div>
            <h2 className="text-xl font-bold">Tên người dùng</h2>
            <p className="text-sm text-zinc-400">@username</p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold">Videos</h3>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-28 bg-zinc-900 rounded-md" />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
