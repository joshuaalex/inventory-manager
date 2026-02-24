import React, { useState, useEffect } from 'react';
import type { InventoryItem } from '../types/inventory';
import './UpdateStockModal.css';

interface UpdateStockModalProps {
  item: InventoryItem | null;
  onClose: () => void;
  onSubmit: (itemId: string, newStock: number) => Promise<void>;
}

export const UpdateStockModal: React.FC<UpdateStockModalProps> = ({
  item,
  onClose,
  onSubmit,
}) => {
  const [stock, setStock] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Initialize stock value when item changes
  useEffect(() => {
    if (item) {
      setStock(item.stock.toString());
      setError('');
      setSubmitError('');
    }
  }, [item]);

  const validateStock = (value: string): boolean => {
    // Check if empty
    if (!value) {
      setError('Stock quantity is required');
      return false;
    }

    // Check if it's a valid number
    const numValue = Number(value);
    if (!Number.isInteger(numValue)) {
      setError('Stock must be a whole number');
      return false;
    }

    // Check if it's positive
    if (numValue <= 0) {
      setError('Stock must be a positive number');
      return false;
    }

    setError('');
    return true;
  };

  const handleStockChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setStock(value);

    // Clear error on input change
    if (error) {
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!item || !validateStock(stock)) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const newStock = Number(stock);
      await onSubmit(item.id, newStock);
      // Reset form and close modal
      setStock('');
      setError('');
      onClose();
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to update stock';
      setSubmitError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!item) {
    return null;
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Update Stock</h2>
          <button
            onClick={onClose}
            className="modal-close"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <p className="item-info">
            <strong>{item.name}</strong> (SKU: {item.sku})
          </p>
          <p className="current-stock">
            Current stock: <strong>{item.stock}</strong>
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="stock-input">New Stock Quantity</label>
              <input
                id="stock-input"
                type="number"
                min="1"
                value={stock}
                onChange={handleStockChange}
                className={`stock-input ${error ? 'input-error' : ''}`}
                placeholder="Enter new stock quantity"
                disabled={isSubmitting}
                autoFocus
              />
              {error && <p className="error-message">{error}</p>}
              {submitError && <p className="error-message">{submitError}</p>}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting || !stock}
              >
                {isSubmitting ? 'Updating...' : 'Update Stock'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
