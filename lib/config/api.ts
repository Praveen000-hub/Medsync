// API endpoints configuration

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    signup: '/auth/signup',
    logout: '/auth/logout'
  },
  medicines: {
    search: '/medicines/search',
    details: '/medicines/:id'
  },
  prescriptions: {
    upload: '/prescriptions/upload',
    validate: '/prescriptions/validate'
  },
  doctors: {
    list: '/doctors',
    book: '/doctors/book'
  },
  cart: {
    get: '/cart',
    add: '/cart/add',
    update: '/cart/update',
    remove: '/cart/remove'
  }
};
