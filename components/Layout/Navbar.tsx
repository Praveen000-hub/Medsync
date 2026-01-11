'use client';
import Link from 'next/link';
import { ShoppingCart, User, Search, Menu } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <h1 className="text-2xl font-bold text-blue-600">MedSync</h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/upload-rx" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Upload Rx
            </Link>
            <Link href="/search" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Medicines
            </Link>
            <Link href="/doctor-consult" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Consult Doctor
            </Link>
            <Link href="/subscription" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Subscriptions
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Search size={20} className="text-gray-600" />
            </button>
            <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ShoppingCart size={20} className="text-gray-600" />
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">0</span>
            </Link>
            <Link href="/login" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <User size={20} className="text-gray-600" />
            </Link>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Menu size={20} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            <Link href="/upload-rx" className="block py-2 text-gray-700 hover:text-blue-600 font-medium">
              Upload Rx
            </Link>
            <Link href="/search" className="block py-2 text-gray-700 hover:text-blue-600 font-medium">
              Medicines
            </Link>
            <Link href="/doctor-consult" className="block py-2 text-gray-700 hover:text-blue-600 font-medium">
              Consult Doctor
            </Link>
            <Link href="/subscription" className="block py-2 text-gray-700 hover:text-blue-600 font-medium">
              Subscriptions
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
