import React, { useState } from 'react';
import api from '../api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState('');

  async function handleLogin() {
    try {
      const res = await api.post('/auth/login', { email, password: pw });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      setMsg('Logged in as ' + res.data.role);
    } catch (err) {
      console.error(err);
      setMsg(err?.response?.data?.error || 'Login failed');
    }
  }

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="email" value={email} onChange={e => setEmail(e.target.value)} />
      <br />
      <input placeholder="password" value={pw} onChange={e => setPw(e.target.value)} type="password" />
      <br />
      <button onClick={handleLogin}>Login</button>
      <div>{msg}</div>
    </div>
  );
}