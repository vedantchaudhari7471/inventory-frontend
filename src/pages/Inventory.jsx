import React, { useEffect, useState } from 'react';
import api from '../api';

export default function Inventory() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/items').then(r => setItems(r.data)).catch(console.error);
  }, []);

  return (
    <div>
      <h2>Inventory (view only)</h2>
      <table border="1">
        <thead><tr><th>ID</th><th>Name</th><th>SKU</th><th>Qty</th><th>Location</th></tr></thead>
        <tbody>
          {items.map(it => <tr key={it._id}><td>{it._id}</td><td>{it.name}</td><td>{it.sku}</td><td>{it.qty}</td><td>{it.location}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}