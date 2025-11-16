import React, { useState } from 'react';
import './SweetCard.css';

const SweetCard = ({ sweet, onPurchase, onRestock, onEdit, onDelete, isAdmin }) => {
  const [restockQuantity, setRestockQuantity] = useState(10);

  const handlePurchase = () => {
    onPurchase(sweet._id, 1);
  };

  const handleRestock = () => {
    if (restockQuantity > 0) {
      onRestock(sweet._id, parseInt(restockQuantity));
      setRestockQuantity(10);
    }
  };

  const getCategoryEmoji = (category) => {
    const emojis = {
      chocolate: '🍫',
      candy: '🍭',
      cake: '🎂',
      cookie: '🍪',
      'ice-cream': '🍨',
      other: '🍬',
    };
    return emojis[category] || '🍬';
  };

  return (
    <div className={`sweet-card ${sweet.quantity === 0 ? 'out-of-stock' : ''}`}>
      <div className="sweet-header">
        <span className="sweet-emoji">{getCategoryEmoji(sweet.category)}</span>
        <div className="sweet-title-section">
          <h3 className="sweet-name">{sweet.name}</h3>
          <span className="sweet-category">{sweet.category}</span>
        </div>
      </div>

      {sweet.description && (
        <p className="sweet-description">{sweet.description}</p>
      )}

      <div className="sweet-details">
        <div className="sweet-price">${sweet.price.toFixed(2)}</div>
        <div className={`sweet-quantity ${sweet.quantity === 0 ? 'zero' : ''}`}>
          {sweet.quantity === 0 ? 'Out of Stock' : `Stock: ${sweet.quantity}`}
        </div>
      </div>

      <div className="sweet-actions">
        <button
          className="btn-purchase"
          onClick={handlePurchase}
          disabled={sweet.quantity === 0}
        >
          {sweet.quantity === 0 ? 'Out of Stock' : 'Purchase'}
        </button>

        {isAdmin && (
          <div className="admin-actions">
            <button className="btn-edit" onClick={() => onEdit(sweet)}>
              Edit
            </button>
            <button className="btn-delete" onClick={() => onDelete(sweet._id)}>
              Delete
            </button>
            <div className="restock-section">
              <input
                type="number"
                min="1"
                value={restockQuantity}
                onChange={(e) => setRestockQuantity(e.target.value)}
                className="restock-input"
                placeholder="Qty"
              />
              <button className="btn-restock" onClick={handleRestock}>
                Restock
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SweetCard;

