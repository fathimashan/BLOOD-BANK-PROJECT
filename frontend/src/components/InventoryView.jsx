import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function InventoryView() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchInventory();
  }, []);

  async function fetchInventory() {
    try {
      const res = await axios.get('http://localhost:5000/inventory');
      setItems(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch inventory');
    }
  }

  return (
    <div className="inventory-grid">
      {items.length === 0 ? (
        <p className="error-message">No inventory data available.</p>
      ) : (
        items.map(i => (
          <div key={i.blood_type} className="inventory-item">
            <div className="blood-type">{i.blood_type}</div>
            <div className="units">{i.units} units</div>
          </div>
        ))
      )}
    </div>
  );
}
