import React from 'react';

export default function Navigation() {
  const navItems = [
    { icon: '🏠', label: 'Trang chủ' },
    { icon: '🔍', label: 'Khám phá' },
    { icon: '👤', label: 'Hồ sơ' },
  ];

  return (
    <nav className="fixed z-50 bg-black text-white border-gray-800
      /* Mobile: Bottom Nav */
      bottom-0 left-0 right-0 h-16 border-t flex justify-around items-center
      /* PC: Left Sidebar */
      md:top-0 md:left-0 md:bottom-0 md:w-64 md:h-screen md:border-r md:border-t-0 md:flex-col md:justify-start md:items-start md:p-6 md:space-y-6">
      
      <div className="hidden md:block text-xl font-bold mb-8 text-red-500">TikTok Clone</div>
      
      {navItems.map((item, index) => (
        <button 
          key={index} 
          className="flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-4 p-2 w-full rounded-lg hover:bg-zinc-900 transition-colors"
        >
          <span className="text-xl">{item.icon}</span>
          <span className="text-xs md:text-lg font-medium">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}