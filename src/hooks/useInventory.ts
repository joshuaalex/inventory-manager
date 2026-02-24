import { useState, useEffect } from 'react';
import type { InventoryItem } from '../types/inventory';
import { fetchInventory, updateInventoryStock } from '../api/inventory';

interface UseInventoryReturn {
  items: InventoryItem[];
  isLoading: boolean;
  error: string | null;
  updateStock: (itemId: string, newStock: number) => Promise<void>;
  retryFetch: () => Promise<void>;
}

export const useInventory = (): UseInventoryReturn => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadInventory = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchInventory();
      setItems(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const updateStock = async (itemId: string, newStock: number): Promise<void> => {
    // Store previous state for rollback
    const previousItems = items;

    try {
      // Optimistic update
      setItems(items =>
        items.map(item =>
          item.id === itemId ? { ...item, stock: newStock } : item
        )
      );

      // API call
      await updateInventoryStock(itemId, newStock);
    } catch (err) {
      // Rollback on error
      setItems(previousItems);
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to update stock';
      throw new Error(errorMessage);
    }
  };

  const retryFetch = async () => {
    await loadInventory();
  };

  return {
    items,
    isLoading,
    error,
    updateStock,
    retryFetch,
  };
};
