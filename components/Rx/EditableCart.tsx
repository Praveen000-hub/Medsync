'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Lock, Trash2 } from 'lucide-react';

interface Medicine {
  name: string;
  qty: number;
  dosage: string;
  isRxOnly: boolean;
  isLocked: boolean;
}

interface EditableCartProps {
  medicines: Medicine[];
  error: string | null;
  onContinue: () => void;
}

export function EditableCart({
  medicines,
  error,
  onContinue,
}: EditableCartProps) {
  const [cart, setCart] = useState(medicines);

  const handleQtyChange = (index: number, newQty: number) => {
    if (!cart[index].isLocked) {
      const updated = [...cart];
      updated[index].qty = newQty;
      setCart(updated);
    }
  };

  const handleDelete = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
          <p className="text-red-700 font-semibold">{error}</p>
        </div>
      )}

      {/* Cart Items */}
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        {cart.map((med, idx) => (
          <div
            key={idx}
            className="p-4 border-b last:border-b-0 bg-white hover:bg-gray-50"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{med.name}</h3>
                <p className="text-sm text-gray-500">{med.dosage}</p>
              </div>

              <div className="flex items-center gap-4">
                {/* Quantity */}
                {med.isLocked ? (
                  <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-lg">
                    <Lock size={16} className="text-blue-600" />
                    <span className="font-semibold">{med.qty}</span>
                  </div>
                ) : (
                  <input
                    type="number"
                    value={med.qty}
                    onChange={(e) =>
                      handleQtyChange(idx, parseInt(e.target.value))
                    }
                    className="w-16 p-2 border border-gray-300 rounded-lg"
                  />
                )}

                {/* Delete Button */}
                {!med.isRxOnly || !med.isLocked ? (
                  <button
                    onClick={() => handleDelete(idx)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={18} />
                  </button>
                ) : (
                  <span className="text-xs text-gray-400">Required</span>
                )}
              </div>
            </div>

            {med.isLocked && (
              <p className="text-xs text-gray-500 mt-2">
                🔒 Doctor prescribed – Qty locked
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={onContinue}
          className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          Continue to Checkout
        </button>
        <Link
          href="/doctor-consult"
          className="flex-1 border border-gray-300 text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-50 text-center"
        >
          Need Doctor? ₹199
        </Link>
      </div>
    </div>
  );
}
