import { useState } from 'react';

export function useMedicineSearch() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const search = async (query: string) => {
    setLoading(true);
    // Search logic will be implemented here
    setLoading(false);
  };

  return { results, loading, search };
}
