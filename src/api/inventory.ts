import type { InventoryItem } from '../types/inventory';

const MOCK_DATA: InventoryItem[] = [
  { id: '1', name: 'Bolt M8', sku: 'BOLT-M8-100', category: 'Hardware', stock: 150 },
  { id: '2', name: 'Washer 3/8"', sku: 'WASH-38-500', category: 'Hardware', stock: 500 },
  { id: '3', name: 'Steel Nut M10', sku: 'NUT-M10-200', category: 'Hardware', stock: 200 },
  { id: '4', name: 'Spring Clip', sku: 'CLIP-SPR-50', category: 'Hardware', stock: 50 },
  { id: '5', name: 'Plastic Anchor', sku: 'ANCH-PL-300', category: 'Fasteners', stock: 300 },
  { id: '6', name: 'Drywall Screw', sku: 'SCR-DRY-1000', category: 'Fasteners', stock: 1000 },
  { id: '7', name: 'Wood Screw 2"', sku: 'SCR-WD-2IN-400', category: 'Fasteners', stock: 400 },
  { id: '8', name: 'Hex Wrench Set', sku: 'WRENCH-HEX-25', category: 'Tools', stock: 25 },
];

/**
 * Mocked async function to fetch inventory
 * Simulates API delay and occasional failures
 */
export const fetchInventory = async (): Promise<InventoryItem[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1200));

  // Simulate occasional failures (20% chance)
  if (Math.random() < 0.2) {
    throw new Error('Failed to fetch inventory. Please try again.');
  }

  return MOCK_DATA;
};

/**
 * Mocked async function to update stock
 * Simulates API call with optimistic update support
 */
export const updateInventoryStock = async (
  _itemId: string,
  _newStock: number
): Promise<void> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  // Simulate occasional failures (10% chance)
  if (Math.random() < 0.1) {
    throw new Error('Failed to update stock. Please try again.');
  }

  // In a real app, this would update the database
};
