import { useState } from 'react';
import {
  validateFileFormat,
  validateImageQuality,
  validateOCRExtraction,
  validateTampering,
  validateDosage,
} from '@/lib/utils/rx-validator';

export function useRxValidation() {
  const [validating, setValidating] = useState(false);
  const [medicines, setMedicines] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [trustScore, setTrustScore] = useState(0);

  const validate = async (file: File) => {
    setValidating(true);
    setError(null);
    let score = 0;

    try {
      // L1: File format
      const fileValidation = await validateFileFormat(file);
      if (!fileValidation.passed) {
        setError(fileValidation.message);
        return;
      }
      score += fileValidation.trustScore;

      // Convert to image and validate quality (L2)
      const image = await fileToImage(file);
      const qualityValidation = await validateImageQuality(image);
      if (!qualityValidation.passed) {
        setError(qualityValidation.message);
        return;
      }
      score += qualityValidation.trustScore;

      // Convert to base64 for API calls
      const base64 = await fileToBase64(file);

      // L4: OCR extraction
      const ocrValidation = await validateOCRExtraction(base64);
      if (!ocrValidation.passed) {
        setError(ocrValidation.message);
        return;
      }
      setMedicines(ocrValidation.medicines);
      score += ocrValidation.trustScore;

      // L6: Tampering detection
      const tamperingValidation = await validateTampering(base64);
      if (!tamperingValidation.passed) {
        setError(tamperingValidation.message);
        return;
      }
      score += tamperingValidation.trustScore;

      // L10: Dosage validation
      const dosageValidation = await validateDosage(ocrValidation.medicines);
      if (!dosageValidation.passed) {
        setError(dosageValidation.message);
        return;
      }
      score += dosageValidation.trustScore;

      setTrustScore(Math.min(score, 100));
    } catch (err) {
      setError('Validation failed. Try again.');
    } finally {
      setValidating(false);
    }
  };

  return { validating, medicines, error, validate, trustScore };
}

function fileToImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(reader.result?.toString().split(',')[1] || '');
    };
    reader.readAsDataURL(file);
  });
}
