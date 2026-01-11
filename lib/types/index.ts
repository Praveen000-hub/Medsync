// User & Auth
export interface User {
  id: string;
  phone: string;
  name: string;
  email?: string;
  createdAt: Date;
}

// Medicine
export interface Medicine {
  id: string;
  name: string;
  strength: string;
  dosage: string;
  qty: number;
  frequency: string; // OD, BD, TDS
  duration: number; // days
  isRxOnly: boolean;
  isLocked: boolean;
  price: number;
}

// Prescription
export interface Prescription {
  rxId: string;
  userId: string;
  rxType: 'rx_only' | 'otc' | 'mixed';
  medicines: Medicine[];
  doctorName: string;
  hospitalName: string;
  uploadedAt: Date;
  hash: string;
  trustScore: number;
  status: 'pending' | 'verified' | 'rejected';
}

// Cart
export interface CartItem {
  medicineId: string;
  name: string;
  qty: number;
  price: number;
  isRxOnly: boolean;
  isLocked: boolean;
}

// Order
export interface Order {
  orderId: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  deliveryEta: Date;
  warehouse: string;
  createdAt: Date;
}

// Doctor Consultation
export interface Consultation {
  consultationId: string;
  userId: string;
  doctorId: string;
  symptom: string;
  language: string;
  status: 'booked' | 'in-progress' | 'completed';
  scheduledAt: Date;
  digitalRxIssued?: string;
  amount: number; // ₹199
}
