'use client';
import { Tag, Truck, Clock, Shield } from 'lucide-react';

export function PromoBanner() {
  const offers = [
    { icon: Tag, text: 'Flat 20% OFF on first order', subtext: 'Use code: FIRST20' },
    { icon: Truck, text: 'Free delivery on orders above ₹499', subtext: 'Pan India delivery' },
    { icon: Clock, text: 'Doctor consultation at ₹199', subtext: '5-min response time' },
    { icon: Shield, text: '100% Genuine Medicines', subtext: '10-layer verification' },
  ];

  return (
    <section className="bg-linear-to-r from-orange-50 to-yellow-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-900">Special Offers & Benefits</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {offers.map((offer, idx) => {
            const Icon = offer.icon;
            return (
              <div key={idx} className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-orange-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{offer.text}</p>
                    <p className="text-xs text-gray-600 mt-1">{offer.subtext}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
