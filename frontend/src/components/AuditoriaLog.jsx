import { useEffect, useState } from 'react';
import { listarAuditoria } from '../services/api.js';

export default function AuditoriaLog() {
  const [filtro, setFiltro] = useState({ usuario: '' });
  const [registros, setRegistros] = useState([]);
  const [error, setError] = useState(null);

  const cargar = async () => {
    try {
      setError(null);
      const params = filtro.usuario ? { usuario: filtro.usuario } : {};
      const data = await listarAuditoria(params);
      setRegistros(data);
    } catch {
      setError('No se pudo cargar auditoria');
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  return (
    <section className="card">
      <h2>Auditoria del sistema</h2>
      <div className="search-bar" style={{ marginBottom: '1rem' }}>
        <input
          className="search-input"
          placeholder="Filtrar por usuario"
          value={filtro.usuario}
          onChange={(e) => setFiltro((p) => ({ ...p, usuario: e.target.value }))}
        />
        <button className="btn" onClick={cargar}>
          Buscar
        </button>
        <button
          className="btn secondary"
          onClick={() => {
            setFiltro({ usuario: '' });
            cargar();
          }}
        >
          Limpiar
        </button>
      </div>
      {error && <div className="alert error-alert">{error}</div>}
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Usuario</th>
              <th>Accion</th>
              <th>Entidad</th>
              <th>ID</th>
              <th>Resultado</th>
              <th>Detalle</th>
            </tr>
          </thead>
          <tbody>
            {registros.map((r) => (
              <tr key={r.id}>
                <td>{new Date(r.fechaHora).toLocaleString()}</td>
                <td>{r.usuario}</td>
                <td>{r.accion}</td>
                <td>{r.entidad}</td>
                <td>{r.entidadId}</td>
                <td>{r.resultado}</td>
                <td>{r.detalle}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
