import { useState } from 'react';

export function useCart() {
  const [items, setItems] = useState<any[]>([]);

  const addItem = (item: any) => {
    setItems([...items, item]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item: any) => item.id !== id));
  };

  return { items, addItem, removeItem };
}
