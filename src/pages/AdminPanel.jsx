import React, { useEffect, useState } from 'react';
import api from '../api';

export default function AdminPanel() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', sku: '', qty: 0, location: '' });

  useEffect(() => { fetchItems(); }, []);

  function fetchItems() {
    api.get('/items').then(r => setItems(r.data)).catch(console.error);
  }

  async function addItem() {
    try {
      const r = await api.post('/items', form);
      setItems([r.data, ...items]);
      setForm({ name: '', sku: '', qty: 0, location: '' });
    } catch (e) { console.error(e); alert('Add failed'); }
  }

  async function deleteItem(id) {
    if (!confirm('Delete?')) return;
    await api.delete(`/items/${id}`);
    setItems(items.filter(i => i._id !== id));
  }

  async function saveItem(it) {
    const updated = await api.put(`/items/${it._id}`, it);
    setItems(items.map(i => i._id === it._id ? updated.data : i));
  }

  return (
    <div>
      <h2>Admin Panel</h2>
      <div>
        <input value={form.name} placeholder="name" onChange={e => setForm({ ...form, name: e.target.value })} />
        <input value={form.sku} placeholder="sku" onChange={e => setForm({ ...form, sku: e.target.value })} />
        <input value={form.qty} type="number" placeholder="qty" onChange={e => setForm({ ...form, qty: Number(e.target.value) })} />
        <input value={form.location} placeholder="location" onChange={e => setForm({ ...form, location: e.target.value })} />
        <button onClick={addItem}>Add</button>
      </div>

      <table border="1">
        <thead><tr><th>id</th><th>name</th><th>sku</th><th>qty</th><th>location</th><th>actions</th></tr></thead>
        <tbody>
          {items.map(it => (
            <tr key={it._id}>
              <td>{it._id}</td>
              <td><input defaultValue={it.name} onBlur={e => saveItem({ ...it, name: e.target.value })} /></td>
              <td><input defaultValue={it.sku} onBlur={e => saveItem({ ...it, sku: e.target.value })} /></td>
              <td><input defaultValue={it.qty} type="number" onBlur={e => saveItem({ ...it, qty: Number(e.target.value) })} /></td>
              <td><input defaultValue={it.location} onBlur={e => saveItem({ ...it, location: e.target.value })} /></td>
              <td><button onClick={() => deleteItem(it._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}