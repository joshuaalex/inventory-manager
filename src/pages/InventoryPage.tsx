import React, { useState, useMemo } from 'react';
import type { InventoryItem } from '../types/inventory';
import { useInventory } from '../hooks/useInventory';
import { useSearchParams } from '../hooks/useSearchParams';
import { InventoryTable, UpdateStockModal, SearchBar } from '../components';
import './InventoryPage.css';

export const InventoryPage: React.FC = () => {
  const { items, isLoading, error, updateStock, retryFetch } = useInventory();
  const { search, setSearch } = useSearchParams();
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  // Filter items based on search term
  const filteredItems = useMemo(() => {
    const searchLower = search.toLowerCase();
    return items.filter(
      item =>
        item.name.toLowerCase().includes(searchLower) ||
        item.sku.toLowerCase().includes(searchLower) ||
        item.category.toLowerCase().includes(searchLower)
    );
  }, [items, search]);

  const handleUpdateStock = async (itemId: string, newStock: number) => {
    await updateStock(itemId, newStock);
    setSelectedItem(null);
  };

  return (
    <div className="inventory-page">
      <header className="page-header">
        <div className="header-content">
          <h1>Inventory Manager</h1>
          <p className="subtitle">Manage your stock levels efficiently</p>
        </div>
      </header>

      <main className="page-content">
        <div className="toolbar">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search by name, SKU, or category..."
          />
          <div className="result-count">
            {!isLoading && !error && (
              <span>
                {filteredItems.length} of {items.length} items
              </span>
            )}
          </div>
        </div>

        <InventoryTable
          items={filteredItems}
          onRowClick={setSelectedItem}
          isLoading={isLoading}
          error={error}
          onRetry={retryFetch}
        />
      </main>

      <UpdateStockModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onSubmit={handleUpdateStock}
      />
    </div>
  );
};
