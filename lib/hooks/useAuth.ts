import { useState, useEffect } from 'react';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Auth logic will be implemented here
    setLoading(false);
  }, []);

  return { user, loading };
}

// Alias for compatibility
export function useUser() {
  return useAuth();
}
