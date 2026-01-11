'use client';
import Link from 'next/link';
import { Pill, Activity, Baby, Heart, Thermometer, Stethoscope, Leaf, Sparkles } from 'lucide-react';

export function CategoryCards() {
  const categories = [
    { id: 1, name: 'Pain Relief', icon: Pill, color: 'bg-red-100', iconColor: 'text-red-600', count: '250+ products' },
    { id: 2, name: 'Diabetes Care', icon: Activity, color: 'bg-blue-100', iconColor: 'text-blue-600', count: '180+ products' },
    { id: 3, name: 'Baby Care', icon: Baby, color: 'bg-pink-100', iconColor: 'text-pink-600', count: '320+ products' },
    { id: 4, name: 'Heart Health', icon: Heart, color: 'bg-purple-100', iconColor: 'text-purple-600', count: '150+ products' },
    { id: 5, name: 'Fever & Cold', icon: Thermometer, color: 'bg-orange-100', iconColor: 'text-orange-600', count: '200+ products' },
    { id: 6, name: 'Vitamins', icon: Sparkles, color: 'bg-yellow-100', iconColor: 'text-yellow-600', count: '400+ products' },
    { id: 7, name: 'Ayurvedic', icon: Leaf, color: 'bg-green-100', iconColor: 'text-green-600', count: '280+ products' },
    { id: 8, name: 'Healthcare', icon: Stethoscope, color: 'bg-indigo-100', iconColor: 'text-indigo-600', count: '350+ products' },
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
          <Link href="/categories" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link key={category.id} href={`/category/${category.id}`}>
                <div className="bg-white rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer border border-gray-100">
                  <div className={`${category.color} w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto`}>
                    <Icon size={32} className={category.iconColor} />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-center mb-1">{category.name}</h3>
                  <p className="text-xs text-gray-500 text-center">{category.count}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
