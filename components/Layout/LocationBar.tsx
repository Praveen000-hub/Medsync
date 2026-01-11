'use client';
import { useState, useEffect } from 'react';
import { useLocationStore } from '@/lib/store/useLocationStore';
import { MapPin } from 'lucide-react';

// Helper function for reverse geocoding
async function reverseGeocode(latitude: number, longitude: number): Promise<any> {
  // Placeholder - implement with actual geocoding service
  return {
    area: 'Detected Location',
    pincode: '110085',
    latitude,
    longitude,
    distance: 0,
  };
}

export function LocationBar() {
  const { location, setLocation } = useLocationStore();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Auto-detect GPS on mount
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords;
        reverseGeocode(latitude, longitude).then(setLocation);
      });
    }
  }, []);

  return (
    <div className="bg-linear-to-r from-blue-600 to-blue-700 text-white sticky top-0 z-40 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer hover:opacity-90">
          <MapPin size={20} />
          <span className="text-sm font-semibold">{location.area}</span>
          <span className="text-xs text-blue-100">{location.pincode}</span>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="text-xs bg-white text-blue-600 px-3 py-1 rounded-full font-semibold hover:bg-blue-50"
        >
          Change
        </button>

        {/* Modal for location change */}
        {showModal && (
          <LocationModal onClose={() => setShowModal(false)} />
        )}
      </div>
    </div>
  );
}

function LocationModal({ onClose }: { onClose: () => void }) {
  const { setLocation } = useLocationStore();
  const [pincode, setPincode] = useState('');

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-96 shadow-lg">
        <h2 className="text-lg font-bold mb-4">Select Location</h2>
        <input
          type="text"
          placeholder="Enter pincode..."
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg mb-4"
        />
        <button
          onClick={() => {
            setLocation(pincode);
            onClose();
          }}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold"
        >
          Confirm
        </button>
      </div>
    </div>
  );
}
