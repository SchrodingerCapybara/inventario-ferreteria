import { useEffect, useState } from 'react';
import ProductForm from '../components/ProductForm.jsx';
import ProductList from '../components/ProductList.jsx';
import SearchBar from '../components/SearchBar.jsx';
import CategoryManager from '../components/CategoryManager.jsx';
import {
  createCategoria,
  createProducto,
  deleteCategoria,
  deleteProducto,
  fetchCategorias,
  fetchProductos,
  updateCategoria,
  updateProducto
} from '../services/api.js';

export default function CatalogPage({ puedeGestionarCatalogo = true }) {
  const [categorias, setCategorias] = useState([]);
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState(null);
  const [categoriaError, setCategoriaError] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      setLoading(true);
      const [cats, prods] = await Promise.all([fetchCategorias(), fetchProductos()]);
      setCategorias(cats);
      setProductos(prods);
    } catch (err) {
      setError('No se pudo cargar la informacion.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (payload) => {
    try {
      setError(null);
      setLoading(true);
      if (selected) {
        await updateProducto(selected.id, payload);
      } else {
        await createProducto(payload);
      }
      setSelected(null);
      await handleSearch('');
    } catch (err) {
      setError(err.response?.data?.message || 'Ocurrio un error al guardar el producto');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Confirma eliminar este producto?')) return;
    try {
      setError(null);
      setLoading(true);
      await deleteProducto(id);
      await handleSearch('');
    } catch (err) {
      setError('No fue posible eliminar el registro');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveCategoria = async (payload, id) => {
    try {
      setCategoriaError(null);
      setLoading(true);
      if (id) {
        await updateCategoria(id, payload);
      } else {
        await createCategoria(payload);
      }
      const cats = await fetchCategorias();
      setCategorias(cats);
    } catch (err) {
      setCategoriaError(err.response?.data?.message || 'No se pudo guardar la categoria');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategoria = async (id) => {
    if (!window.confirm('Confirma eliminar esta categoria?')) return;
    try {
      setCategoriaError(null);
      setLoading(true);
      await deleteCategoria(id);
      const cats = await fetchCategorias();
      setCategorias(cats);
      await handleSearch('');
    } catch (err) {
      setCategoriaError(err.response?.data?.message || 'No fue posible eliminar la categoria (tiene productos asociados?)');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (term) => {
    try {
      setError(null);
      setLoading(true);
      const prods = await fetchProductos(term);
      setProductos(prods);
      if (!term) {
        setSelected(null);
      }
    } catch (err) {
      setError('No fue posible recuperar los productos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      {error && (
        <div className="card" style={{ border: '1px solid #f87171', background: '#fee2e2', color: '#991b1b' }}>
          {error}
        </div>
      )}
      {categoriaError && (
        <div className="card" style={{ border: '1px solid #facc15', background: '#fefce8', color: '#92400e' }}>
          {categoriaError}
        </div>
      )}

      <SearchBar onSearch={handleSearch} />

      <div className="grid-two-columns">
        <div className="stack">
          {puedeGestionarCatalogo && (
            <>
              <ProductForm
                categorias={categorias}
                initialData={selected}
                onSubmit={handleCreateOrUpdate}
                onCancel={() => setSelected(null)}
              />
              <CategoryManager categorias={categorias} onSave={handleSaveCategoria} onDelete={handleDeleteCategoria} />
            </>
          )}
        </div>
        <div>
          {loading && <div className="card">Cargando informacion...</div>}
          <ProductList productos={productos} onEdit={setSelected} onDelete={handleDelete} puedeGestionar={puedeGestionarCatalogo} />
        </div>
      </div>
    </section>
  );
}
