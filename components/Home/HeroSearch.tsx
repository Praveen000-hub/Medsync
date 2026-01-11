'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export function HeroSearch() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="bg-linear-to-b from-blue-50 to-white py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-2">
          Your medicines, safely verified
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Upload prescription or search for medicines
        </p>

        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            placeholder="Search medicines or symptoms..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl text-lg focus:border-blue-600 focus:outline-none"
          />
          <Search
            size={24}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </form>
      </div>
    </div>
  );
}
