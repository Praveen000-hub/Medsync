'use client';
import Link from 'next/link';
import {
  Upload,
  Zap,
  MessageCircle,
  User,
  Heart,
  Clock,
} from 'lucide-react';

const features = [
  {
    id: 'upload-rx',
    icon: Upload,
    title: 'Upload Prescription',
    desc: '10-layer verified',
    href: '/upload-rx',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 'ai-consult',
    icon: Zap,
    title: 'AI Consult',
    desc: 'Instant diagnosis',
    href: '/ai-consult',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    id: 'chatbot',
    icon: MessageCircle,
    title: 'Chatbot',
    desc: '24/7 support',
    href: '/chatbot',
    color: 'bg-green-100 text-green-600',
  },
  {
    id: 'doctor',
    icon: User,
    title: 'Doctor Consult',
    desc: '₹199 – 5min',
    href: '/doctor-consult',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    id: 'refill',
    icon: Heart,
    title: 'Auto Refill',
    desc: 'Weekly/Monthly',
    href: '/subscription',
    color: 'bg-red-100 text-red-600',
  },
  {
    id: 'tracking',
    icon: Clock,
    title: 'Track Order',
    desc: 'Real-time updates',
    href: '/dashboard',
    color: 'bg-indigo-100 text-indigo-600',
  },
];

export function FeatureGrid() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link key={feature.id} href={feature.href}>
              <div className="p-4 border border-gray-200 rounded-xl hover:shadow-lg transition-all cursor-pointer">
                <div
                  className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-3`}
                >
                  <Icon size={24} />
                </div>
                <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
