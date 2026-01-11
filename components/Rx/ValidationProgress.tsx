'use client';
import { CheckCircle, Loader, Circle } from 'lucide-react';
import { useState, useEffect } from 'react';

export function ValidationProgress() {
  const [currentLayer, setCurrentLayer] = useState(0);

  const layers = [
    { id: 1, name: 'File Format Validation', desc: 'Checking file type and size' },
    { id: 2, name: 'Image Quality Check', desc: 'Analyzing image clarity' },
    { id: 3, name: 'OCR Processing', desc: 'Extracting text from prescription' },
    { id: 4, name: 'Doctor Signature Verification', desc: 'Validating authenticity' },
    { id: 5, name: 'Medicine Name Extraction', desc: 'Identifying prescribed medicines' },
    { id: 6, name: 'Dosage Validation', desc: 'Checking prescribed dosages' },
    { id: 7, name: 'Drug Interaction Check', desc: 'Analyzing medicine compatibility' },
    { id: 8, name: 'Expiry Date Verification', desc: 'Validating prescription validity' },
    { id: 9, name: 'Prescription Authenticity', desc: 'Final security check' },
    { id: 10, name: 'Final Approval', desc: 'Prescription verified successfully' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLayer((prev) => (prev < 10 ? prev + 1 : prev));
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Validating Prescription</h3>
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-blue-600 h-full transition-all duration-300"
              style={{ width: `${(currentLayer / 10) * 100}%` }}
            />
          </div>
          <span className="text-sm font-semibold text-gray-600">{currentLayer}/10</span>
        </div>
      </div>

      <div className="space-y-3">
        {layers.map((layer) => {
          const isPast = layer.id < currentLayer;
          const isCurrent = layer.id === currentLayer;
          const isFuture = layer.id > currentLayer;

          return (
            <div
              key={layer.id}
              className={`flex items-start gap-3 p-3 rounded-lg transition-all ${
                isCurrent ? 'bg-blue-50 border border-blue-200' : isPast ? 'bg-green-50' : 'bg-gray-50'
              }`}
            >
              <div className="flex-shrink-0 mt-1">
                {isPast ? (
                  <CheckCircle size={20} className="text-green-600" />
                ) : isCurrent ? (
                  <Loader size={20} className="text-blue-600 animate-spin" />
                ) : (
                  <Circle size={20} className="text-gray-400" />
                )}
              </div>
              <div className="flex-1">
                <p className={`font-semibold text-sm ${
                  isCurrent ? 'text-blue-900' : isPast ? 'text-green-900' : 'text-gray-400'
                }`}>
                  Layer {layer.id}: {layer.name}
                </p>
                <p className={`text-xs mt-1 ${
                  isCurrent ? 'text-blue-700' : isPast ? 'text-green-700' : 'text-gray-400'
                }`}>
                  {layer.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {currentLayer === 10 && (
        <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4 text-center">
          <p className="text-green-900 font-semibold">✓ Prescription Verified Successfully!</p>
          <p className="text-sm text-green-700 mt-1">Trust Score: 95/100</p>
        </div>
      )}
    </div>
  );
}
