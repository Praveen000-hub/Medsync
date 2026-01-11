/**
 * Medicine Classification (Rx-only vs OTC)
 * Used for cart locking logic
 */

const RX_ONLY_MEDICINES = [
  'Oxycodone',
  'Tramadol',
  'Insulin',
  'Metformin',
  'Antibiotics',
  // ... more from database
];

const OTC_MEDICINES = [
  'Paracetamol',
  'Dolo',
  'Crocin',
  'Vitamin D',
  'Multivitamins',
  // ... more
];

export function classifyMedicine(name: string): 'rx_only' | 'otc' {
  const normalizedName = name.toLowerCase().trim();

  if (
    RX_ONLY_MEDICINES.some((m) =>
      normalizedName.includes(m.toLowerCase())
    )
  ) {
    return 'rx_only';
  }

  return 'otc';
}

export function classifyRx(medicines: any[]): 'rx_only' | 'otc' | 'mixed' {
  const rxCount = medicines.filter(
    (m) => classifyMedicine(m.name) === 'rx_only'
  ).length;

  if (rxCount === 0) return 'otc';
  if (rxCount === medicines.length) return 'rx_only';
  return 'mixed';
}
