import { useState } from 'react';

const emptyForm = {
  nombre: '',
  descripcion: '',
  activa: true
};

export default function CategoryManager({ categorias = [], onSave, onDelete }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);

  const validate = () => {
    const temp = {};
    if (!form.nombre.trim()) temp.nombre = 'El nombre es obligatorio';
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    await onSave(form, editingId);
    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  };

  const handleEdit = (categoria) => {
    setEditingId(categoria.id);
    setForm({
      nombre: categoria.nombre ?? '',
      descripcion: categoria.descripcion ?? '',
      activa: categoria.activa ?? true
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
  };

  return (
    <div className="card">
      <h2>{editingId ? 'Editar categoria' : 'Registrar categoria'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-control">
          <label htmlFor="categoriaNombre">Nombre</label>
          <input
            id="categoriaNombre"
            name="nombre"
            value={form.nombre}
            onChange={(event) => setForm((prev) => ({ ...prev, nombre: event.target.value }))}
            placeholder="Ej. Iluminacion"
          />
          {errors.nombre && <span className="error">{errors.nombre}</span>}
        </div>
        <div className="form-control">
          <label htmlFor="categoriaDescripcion">Descripcion</label>
          <textarea
            id="categoriaDescripcion"
            name="descripcion"
            value={form.descripcion}
            onChange={(event) => setForm((prev) => ({ ...prev, descripcion: event.target.value }))}
            rows={2}
          />
        </div>
        <div className="form-control" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.5rem' }}>
          <input
            id="categoriaActiva"
            name="activa"
            type="checkbox"
            checked={form.activa}
            onChange={(event) => setForm((prev) => ({ ...prev, activa: event.target.checked }))}
          />
          <label htmlFor="categoriaActiva">Categoria activa</label>
        </div>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button type="submit" className="btn">
            {editingId ? 'Actualizar' : 'Guardar'}
          </button>
          {editingId && (
            <button type="button" className="btn secondary" onClick={handleCancel}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      <hr style={{ margin: '1.25rem 0', borderColor: '#e2e8f0' }} />

      <h3 style={{ marginTop: 0 }}>Categorias registradas</h3>
      {categorias.length === 0 ? (
        <p>No hay categorias. Cree la primera para asociar productos.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {categorias.map((cat) => (
            <li key={cat.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>{cat.nombre}</strong>
                {cat.descripcion && <div style={{ color: '#64748b', fontSize: '0.9rem' }}>{cat.descripcion}</div>}
                <div style={{ color: '#0f172a', fontSize: '0.85rem' }}>Activa: {cat.activa ? 'Si' : 'No'}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="button" className="btn secondary" onClick={() => handleEdit(cat)}>
                  Editar
                </button>
                <button type="button" className="btn danger" onClick={() => onDelete(cat.id)}>
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
