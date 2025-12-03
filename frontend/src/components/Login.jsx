import { useState } from 'react';
import { login } from '../services/api.js';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError(null);
      const data = await login(form.username, form.password);
      onLogin(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Credenciales invalidas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 420, margin: '2rem auto' }}>
      <h2>Iniciar sesion</h2>
      <form onSubmit={handleSubmit} className="stack">
        <div className="form-control">
          <label htmlFor="username">Usuario</label>
          <input
            id="username"
            name="username"
            value={form.username}
            onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))}
            autoComplete="username"
          />
        </div>
        <div className="form-control">
          <label htmlFor="password">Contrasena</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
            autoComplete="current-password"
          />
        </div>
        {error && <div className="alert error-alert">{error}</div>}
        <button className="btn" type="submit" disabled={loading}>
          {loading ? 'Validando...' : 'Ingresar'}
        </button>
        <p style={{ color: '#475569', fontSize: '0.9rem' }}>
          Usuarios semilla: admin/admin123 (ADMIN) y operador/oper123 (OPERADOR)
        </p>
      </form>
    </div>
  );
}
