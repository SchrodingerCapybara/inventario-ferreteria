import { useEffect, useState } from 'react';

const initialState = {
  sku: '',
  nombre: '',
  descripcion: '',
  precio: '',
  stockActual: '',
  stockMinimo: '',
  categoriaId: '',
  activo: true
};

export default function ProductForm({ onSubmit, categorias = [], initialData, onCancel }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        nombre: initialData.nombre ?? '',
        descripcion: initialData.descripcion ?? '',
        precio: initialData.precio ?? '',
        stockActual: initialData.stockActual ?? '',
        stockMinimo: initialData.stockMinimo ?? '',
        categoriaId: initialData.categoriaId ?? '',
        sku: initialData.sku ?? '',
        activo: initialData.activo ?? true
      });
    } else {
      setForm(initialState);
    }
  }, [initialData]);

  const validate = () => {
    const temp = {};
    if (!form.sku.trim()) temp.sku = 'El SKU es obligatorio';
    if (!form.nombre.trim()) temp.nombre = 'El nombre es obligatorio';
    if (!form.precio || Number(form.precio) <= 0) temp.precio = 'Precio debe ser mayor a cero';
    if (form.stockActual === '' || Number(form.stockActual) < 0) temp.stockActual = 'Stock no puede ser negativo';
    if (form.stockMinimo === '' || Number(form.stockMinimo) < 0) temp.stockMinimo = 'Minimo no puede ser negativo';
    if (!form.categoriaId) temp.categoriaId = 'Seleccione una categoria';
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      sku: form.sku,
      precio: Number(form.precio),
      stockActual: Number(form.stockActual),
      stockMinimo: Number(form.stockMinimo),
      categoriaId: Number(form.categoriaId),
      activo: Boolean(form.activo)
    });
  };

  const isEditing = Boolean(initialData);

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>{isEditing ? 'Editar producto' : 'Registrar producto'}</h2>
      <div className="grid-two-columns">
        <div className="form-control">
          <label htmlFor="sku">SKU</label>
          <input id="sku" name="sku" value={form.sku} onChange={handleChange} placeholder="Ej. HERR-001" />
          {errors.sku && <span className="error">{errors.sku}</span>}
        </div>
        <div className="form-control">
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Ej. Sierra circular"
          />
          {errors.nombre && <span className="error">{errors.nombre}</span>}
        </div>
        <div className="form-control">
          <label htmlFor="categoriaId">Categoria</label>
          <select id="categoriaId" name="categoriaId" value={form.categoriaId} onChange={handleChange}>
            <option value="">Seleccione...</option>
            {categorias.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nombre}
              </option>
            ))}
          </select>
          {errors.categoriaId && <span className="error">{errors.categoriaId}</span>}
        </div>
      </div>
      <div className="form-control">
        <label htmlFor="descripcion">Descripcion</label>
        <textarea
          id="descripcion"
          name="descripcion"
          value={form.descripcion}
          onChange={handleChange}
          rows={3}
        />
      </div>
      <div className="grid-two-columns">
        <div className="form-control">
          <label htmlFor="precio">Precio (CRC)</label>
          <input id="precio" name="precio" type="number" value={form.precio} onChange={handleChange} step="0.01" />
          {errors.precio && <span className="error">{errors.precio}</span>}
        </div>
        <div className="form-control">
          <label htmlFor="stockActual">Stock actual</label>
          <input id="stockActual" name="stockActual" type="number" value={form.stockActual} onChange={handleChange} />
          {errors.stockActual && <span className="error">{errors.stockActual}</span>}
        </div>
        <div className="form-control">
          <label htmlFor="stockMinimo">Stock minimo</label>
          <input
            id="stockMinimo"
            name="stockMinimo"
            type="number"
            value={form.stockMinimo}
            onChange={handleChange}
          />
          {errors.stockMinimo && <span className="error">{errors.stockMinimo}</span>}
        </div>
      </div>
      <div className="form-control" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.5rem' }}>
        <input
          id="activo"
          name="activo"
          type="checkbox"
          checked={form.activo}
          onChange={(event) => setForm((prev) => ({ ...prev, activo: event.target.checked }))}
        />
        <label htmlFor="activo">Producto activo</label>
      </div>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <button type="submit" className="btn">
          {isEditing ? 'Actualizar' : 'Guardar'}
        </button>
        {isEditing && (
          <button type="button" className="btn secondary" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
