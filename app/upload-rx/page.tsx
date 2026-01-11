'use client';
import { useState } from 'react';
import { RxUploadArea } from '@/components/Rx/RxUploadArea';
import { ValidationProgress } from '@/components/Rx/ValidationProgress';
import { EditableCart } from '@/components/Rx/EditableCart';
import { useRxValidation } from '@/lib/hooks/useRxValidation';

type RxStep = 'upload' | 'validating' | 'cart' | 'success';

export default function UploadRxPage() {
  const [step, setStep] = useState<RxStep>('upload');
  const [rxFile, setRxFile] = useState<File | null>(null);
  const { validating, medicines, error, validate } = useRxValidation();

  const handleFileUpload = async (file: File) => {
    setRxFile(file);
    setStep('validating');
    await validate(file);
    setStep('cart');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Upload Your Prescription</h1>
      <p className="text-gray-600 mb-8">
        10-layer verified, secure, and instant
      </p>

      {step === 'upload' && (
        <RxUploadArea onUpload={handleFileUpload} />
      )}

      {step === 'validating' && (
        <ValidationProgress />
      )}

      {step === 'cart' && (
        <EditableCart
          medicines={medicines}
          error={error}
          onContinue={() => setStep('success')}
        />
      )}

      {step === 'success' && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold mb-2">Prescription Verified!</h2>
          <p className="text-gray-600">Proceed to checkout</p>
        </div>
      )}
    </div>
  );
}
