'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface ConsultFormData {
  name: string;
  age: number;
  gender: 'M' | 'F' | 'O';
  symptom: string;
  medicine: string;
  language: 'English' | 'Hindi' | 'Tamil' | 'Telugu';
}

export function ConsultForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<ConsultFormData>({
    name: '',
    age: 0,
    gender: 'M',
    symptom: '',
    medicine: '',
    language: 'English',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Call backend API to process payment + match doctor
    const response = await fetch('/api/doctor/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      router.push('/doctor-consult/video'); // Redirect to video call
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="p-3 border border-gray-300 rounded-lg"
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age || ''}
          onChange={handleChange}
          required
          className="p-3 border border-gray-300 rounded-lg"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg"
        >
          <option value="M">Male</option>
          <option value="F">Female</option>
          <option value="O">Other</option>
        </select>
        <select
          name="language"
          value={formData.language}
          onChange={handleChange}
          className="p-3 border border-gray-300 rounded-lg"
        >
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
          <option value="Tamil">Tamil</option>
          <option value="Telugu">Telugu</option>
        </select>
      </div>

      <textarea
        name="symptom"
        placeholder="Describe your symptoms..."
        value={formData.symptom}
        onChange={handleChange}
        required
        className="w-full p-3 border border-gray-300 rounded-lg min-h-24"
      />

      <input
        type="text"
        name="medicine"
        placeholder="Medicine needed (optional)"
        value={formData.medicine}
        onChange={handleChange}
        className="w-full p-3 border border-gray-300 rounded-lg"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 disabled:opacity-50"
      >
        {loading ? 'Processing...' : '💳 Pay ₹199 & Book'}
      </button>
    </form>
  );
}
