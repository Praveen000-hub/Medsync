'use client';
import { ConsultForm } from '@/components/Doctor/ConsultForm';

export default function DoctorConsultPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Doctor Consultation</h1>
      <p className="text-gray-600 mb-8">
        Connect with a doctor in 5 minutes - ₹199 only
      </p>
      <ConsultForm />
    </div>
  );
}
