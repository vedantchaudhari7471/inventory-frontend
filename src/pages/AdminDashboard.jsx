import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function ItemRow({ it, onSave, onDelete }) {
  const [edit, setEdit] = useState(false);
  const [local, setLocal] = useState(it);

  return (
    <tr>
      <td>{it.id}</td>
      <td>{edit ? <input value={local.name} onChange={e => setLocal({ ...local, name: e.target.value })} /> : it.name}</td>
      <td>{edit ? <input value={local.sku} onChange={e => setLocal({ ...local, sku: e.target.value })} /> : it.sku}</td>
      <td>{edit ? <input value={local.qty} type="number" onChange={e => setLocal({ ...local, qty: Number(e.target.value) })} /> : it.qty}</td>
      <td>{edit ? <input value={local.location} onChange={e => setLocal({ ...local, location: e.target.value })} /> : it.location}</td>
      <td>
        {edit ? <button onClick={() => { onSave(local); setEdit(false); }}>Save</button> : <button onClick={() => setEdit(true)}>Edit</button>}
        <button onClick={() => onDelete(it.id)}>Delete</button>
      </td>
    </tr>
  );
}

export default function AdminDashboard() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', sku: '', qty: 0, location: '' });
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get(`${API}/api/items`, { headers: { Authorization: 'Bearer ' + token } })
      .then(r => setItems(r.data))
      .catch(e => console.error(e));
  }, [token]);

  async function add() {
    const res = await axios.post(`${API}/api/items`, form, { headers: { Authorization: 'Bearer ' + token } });
    setItems([res.data, ...items]);
  }

  async function save(local) {
    const res = await axios.put(`${API}/api/items/${local.id}`, local, { headers: { Authorization: 'Bearer ' + token } });
    setItems(items.map(it => it.id === local.id ? res.data : it));
  }

  async function del(id) {
    await axios.delete(`${API}/api/items/${id}`, { headers: { Authorization: 'Bearer ' + token } });
    setItems(items.filter(it => it.id !== id));
  }

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div>
        <input placeholder="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="sku" value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} />
        <input placeholder="qty" type="number" value={form.qty} onChange={e => setForm({ ...form, qty: Number(e.target.value) })} />
        <input placeholder="location" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
        <button onClick={add}>Add</button>
      </div>

      <table border="1">
        <thead><tr><th>ID</th><th>Name</th><th>SKU</th><th>Qty</th><th>Location</th><th>Actions</th></tr></thead>
        <tbody>
          {items.map(it => <ItemRow key={it.id} it={it} onSave={save} onDelete={del} />)}
        </tbody>
      </table>
    </div>
  );
}