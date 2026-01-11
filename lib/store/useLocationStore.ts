import { create } from 'zustand';

interface Location {
  area: string;
  pincode: string;
  latitude: number;
  longitude: number;
  distance: number; // km
}

interface LocationStore {
  location: Location;
  setLocation: (area: string | Location) => void;
}

const initialLocation: Location = {
  area: 'Rohini',
  pincode: '110085',
  latitude: 28.6139,
  longitude: 77.209,
  distance: 0,
};

export const useLocationStore = create<LocationStore>((set) => ({
  location: initialLocation,
  setLocation: (area) => {
    if (typeof area === 'string') {
      set({ location: { ...initialLocation, area } });
    } else {
      set({ location: area });
    }
  },
}));
