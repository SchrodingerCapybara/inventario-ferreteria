import { useEffect, useState } from 'react';
import { bajoStock, descargarCsv, inventarioActual } from '../services/api.js';

export default function ReportesInventario() {
  const [inventario, setInventario] = useState([]);
  const [criticos, setCriticos] = useState([]);
  const [error, setError] = useState(null);

  const cargar = async () => {
    try {
      setError(null);
      const [inv, bajos] = await Promise.all([inventarioActual(), bajoStock()]);
      setInventario(inv);
      setCriticos(bajos);
    } catch (err) {
      setError('No fue posible cargar los reportes');
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const handleCsv = async () => {
    try {
      const blob = await descargarCsv();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'inventario.csv');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch {
      setError('No se pudo descargar el CSV');
    }
  };

  return (
    <section className="stack">
      {error && <div className="alert error-alert">{error}</div>}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Inventario actual</h2>
          <button className="btn secondary" onClick={handleCsv}>
            Descargar CSV
          </button>
        </div>
        <TablaInventario data={inventario} />
      </div>
      <div className="card">
        <h2>Productos con bajo stock</h2>
        <TablaInventario data={criticos} />
      </div>
    </section>
  );
}

function TablaInventario({ data }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table>
        <thead>
          <tr>
            <th>SKU</th>
            <th>Producto</th>
            <th>Categoria</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Minimo</th>
            <th>Activo</th>
          </tr>
        </thead>
        <tbody>
          {data.map((p) => (
            <tr key={p.id}>
              <td>{p.sku}</td>
              <td>{p.nombre}</td>
              <td>{p.categoriaNombre}</td>
              <td>{Number(p.precio).toLocaleString('es-CR', { style: 'currency', currency: 'CRC' })}</td>
              <td>{p.stockActual}</td>
              <td>{p.stockMinimo}</td>
              <td>{p.activo ? 'Si' : 'No'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
