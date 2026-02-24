export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
}

export interface InventoryState {
  items: InventoryItem[];
  isLoading: boolean;
  error: string | null;
}
