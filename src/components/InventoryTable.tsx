import React from 'react';
import type { InventoryItem } from '../types/inventory';
import './InventoryTable.css';

interface InventoryTableProps {
  items: InventoryItem[];
  onRowClick: (item: InventoryItem) => void;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

export const InventoryTable: React.FC<InventoryTableProps> = ({
  items,
  onRowClick,
  isLoading,
  error,
  onRetry,
}) => {
  if (isLoading) {
    return (
      <div className="table-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading inventory...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="table-container">
        <div className="error-state">
          <h3>Failed to Load Inventory</h3>
          <p>{error}</p>
          <button onClick={onRetry} className="btn btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="table-container">
        <div className="empty-state">
          <p>No items found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="inventory-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Stock</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr
              key={item.id}
              onClick={() => onRowClick(item)}
              className="table-row"
            >
              <td>{item.name}</td>
              <td className="sku">{item.sku}</td>
              <td>{item.category}</td>
              <td className={item.stock < 50 ? 'low-stock' : ''}>
                {item.stock}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
