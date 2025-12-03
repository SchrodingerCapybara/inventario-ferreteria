import { useEffect, useState } from 'react';
import { fetchProductos, listarMovimientos, registrarMovimiento } from '../services/api.js';

export default function MovimientosStock() {
  const [productos, setProductos] = useState([]);
  const [movimientos, setMovimientos] = useState([]);
  const [form, setForm] = useState({ productoId: '', tipo: 'ENTRADA', cantidad: 1 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarProductos();
    cargarMovimientos();
  }, []);

  const cargarProductos = async () => {
    try {
      const data = await fetchProductos();
      setProductos(data);
    } catch {
      setError('No se pudieron cargar productos');
    }
  };

  const cargarMovimientos = async (productoId) => {
    try {
      const data = await listarMovimientos(productoId ? { productoId } : {});
      setMovimientos(data);
    } catch {
      setError('No se pudieron cargar movimientos');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.productoId) {
      setError('Seleccione un producto');
      return;
    }
    try {
      setLoading(true);
      setError(null);
      await registrarMovimiento({
        productoId: Number(form.productoId),
        tipo: form.tipo,
        cantidad: Number(form.cantidad)
      });
      await cargarMovimientos(form.productoId);
      await cargarProductos();
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo registrar el movimiento');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="grid-two-columns">
      <div className="card">
        <h2>Registrar movimiento</h2>
        <form className="stack" onSubmit={handleSubmit}>
          <div className="form-control">
            <label htmlFor="productoId">Producto</label>
            <select
              id="productoId"
              value={form.productoId}
              onChange={(e) => setForm((p) => ({ ...p, productoId: e.target.value }))}
            >
              <option value="">Seleccione...</option>
              {productos.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.sku} - {p.nombre} (stock {p.stockActual})
                </option>
              ))}
            </select>
          </div>
          <div className="form-control">
            <label htmlFor="tipo">Tipo</label>
            <select id="tipo" value={form.tipo} onChange={(e) => setForm((p) => ({ ...p, tipo: e.target.value }))}>
              <option value="ENTRADA">Entrada</option>
              <option value="SALIDA">Salida</option>
            </select>
          </div>
          <div className="form-control">
            <label htmlFor="cantidad">Cantidad</label>
            <input
              id="cantidad"
              type="number"
              min="1"
              value={form.cantidad}
              onChange={(e) => setForm((p) => ({ ...p, cantidad: e.target.value }))}
            />
          </div>
          {error && <div className="alert error-alert">{error}</div>}
          <button className="btn" type="submit" disabled={loading}>
            {loading ? 'Guardando...' : 'Registrar'}
          </button>
        </form>
      </div>

      <div className="card">
        <h2>Movimientos recientes</h2>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Producto</th>
                <th>Tipo</th>
                <th>Cantidad</th>
                <th>Usuario</th>
              </tr>
            </thead>
            <tbody>
              {movimientos.map((m) => (
                <tr key={m.id}>
                  <td>{new Date(m.fechaHora).toLocaleString()}</td>
                  <td>{m.productoNombre}</td>
                  <td>{m.tipo}</td>
                  <td>{m.cantidad}</td>
                  <td>{m.usuario}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
