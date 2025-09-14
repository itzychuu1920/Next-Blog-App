'use client';

import { Search, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';

interface NavbarProps {
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

export function Navbar({ onSearch, searchQuery }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 backdrop-blur-md border-b border-transparent shadow-md">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16">
      <Link href="/" className="flex items-center space-x-2 group">
        <div className="p-2 bg-white/10 rounded-xl group-hover:bg-white/20 transition-all duration-300">
          <BookOpen className="h-6 w-6 text-white drop-shadow-sm" />
        </div>
        <span className="text-xl font-bold text-white hidden sm:block tracking-wide group-hover:scale-105 transition-transform duration-300">
          BlogVerse
        </span>
      </Link>

      {onSearch && (
        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search posts..."
              value={searchQuery || ''}
              onChange={(e) => onSearch(e.target.value)}
              className="pl-10 bg-white/90 border border-transparent rounded-lg shadow-sm 
              focus:border-blue-400 focus:ring-2 focus:ring-blue-400 transition-all"
            />
          </div>
        </div>
      )}

      <div className="flex items-center space-x-4">
        <Link 
          href="/"
          className="text-white hover:text-yellow-300 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-white/10"
        >
          Home
        </Link>
        <Link 
          href="#about"
          className="text-white hover:text-yellow-300 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:bg-white/10"
        >
          About
        </Link>
      </div>
    </div>
  </div>
</nav>
  );
}