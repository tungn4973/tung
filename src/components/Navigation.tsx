'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname() || '/';
  const navItems = [
    { href: '/', icon: '🏠', label: 'Trang chủ' },
    { href: '/discover', icon: '🔍', label: 'Khám phá' },
    { href: '/profile', icon: '👤', label: 'Hồ sơ' },
  ];

  return (
    <nav
      className="fixed z-50 bg-black text-white border-gray-800
      bottom-0 left-0 right-0 h-16 border-t flex justify-around items-center
      md:top-0 md:left-0 md:bottom-0 md:w-64 md:h-screen md:border-r md:border-t-0 md:flex-col md:justify-start md:items-start md:p-6 md:space-y-6"
    >
      <div className="hidden md:block text-xl font-bold mb-8 text-red-500">TikTok Clone</div>

      {navItems.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-4 p-2 w-full rounded-lg transition-colors ${
              active ? 'bg-zinc-900 text-red-500' : 'hover:bg-zinc-900'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-xs md:text-lg font-medium">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}