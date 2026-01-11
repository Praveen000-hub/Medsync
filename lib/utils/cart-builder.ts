// Hybrid cart builder

export function buildCart(items: any[]) {
  // Separate Rx and OTC items
  const rxItems = items.filter(item => item.requiresPrescription);
  const otcItems = items.filter(item => !item.requiresPrescription);

  return {
    rxItems,
    otcItems,
    total: items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  };
}
