import { useState, useEffect } from 'react';

export function useLocation() {
  const [location, setLocation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const updateLocation = (newLocation: string) => {
    setLocation(newLocation);
  };

  return { location, loading, updateLocation };
}
