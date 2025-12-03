export default function ProductList({ productos = [], onEdit, onDelete, puedeGestionar = true }) {
  if (!productos.length) {
    return (
      <div className="card">
        <p>No hay productos registrados. Utilice el formulario para agregar el primero.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Productos disponibles</h2>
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
              {puedeGestionar && <th></th>}
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id}>
                <td>{producto.sku}</td>
                <td>
                  {producto.nombre}
                  {producto.descripcion && <small>{producto.descripcion}</small>}
                </td>
                <td>{producto.categoriaNombre}</td>
                <td>{Number(producto.precio).toLocaleString('es-CR', { style: 'currency', currency: 'CRC' })}</td>
                <td>{producto.stockActual}</td>
                <td>{producto.stockMinimo}</td>
                <td>{producto.activo ? 'Si' : 'No'}</td>
                {puedeGestionar && (
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn secondary" onClick={() => onEdit(producto)}>
                        Editar
                      </button>
                      <button className="btn danger" onClick={() => onDelete(producto.id)}>
                        Eliminar
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
