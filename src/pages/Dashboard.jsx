import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) return;
    axios.get(`${API}/api/items`, { headers: { Authorization: 'Bearer ' + token } })
      .then(r => setItems(r.data))
      .catch(e => console.error(e));
  }, [token]);

  return (
    <div>
      <h2>User Dashboard</h2>
      <table border="1">
        <thead>
          <tr><th>ID</th><th>Name</th><th>SKU</th><th>Qty</th><th>Location</th></tr>
        </thead>
        <tbody>
          {items.map(it => (
            <tr key={it.id}>
              <td>{it.id}</td><td>{it.name}</td><td>{it.sku}</td><td>{it.qty}</td><td>{it.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}