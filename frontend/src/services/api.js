import axios from 'axios';

const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
const authBase = apiBase.replace(/\/api$/, '');

const api = axios.create({
  baseURL: apiBase
});

let token = null;

export const setAuthToken = (value) => {
  token = value;
};

api.interceptors.request.use((config) => {
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const login = async (username, password) => {
  const { data } = await axios.post(`${authBase}/auth/login`, {
    username,
    password
  });
  setAuthToken(data.token);
  return data;
};

// Catalogo
export const fetchCategorias = async () => {
  const { data } = await api.get('/categorias');
  return data;
};

export const createCategoria = async (payload) => {
  const { data } = await api.post('/categorias', payload);
  return data;
};

export const updateCategoria = async (id, payload) => {
  const { data } = await api.put(`/categorias/${id}`, payload);
  return data;
};

export const deleteCategoria = async (id) => {
  await api.delete(`/categorias/${id}`);
};

export const fetchProductos = async (filtro) => {
  const { data } = await api.get('/productos', {
    params: filtro ? { filtro } : {}
  });
  return data;
};

export const createProducto = async (payload) => {
  const { data } = await api.post('/productos', payload);
  return data;
};

export const updateProducto = async (id, payload) => {
  const { data } = await api.put(`/productos/${id}`, payload);
  return data;
};

export const deleteProducto = async (id) => {
  await api.delete(`/productos/${id}`);
};

// Stock
export const registrarMovimiento = async (payload) => {
  const { data } = await api.post('/stock/movimientos', payload);
  return data;
};

export const listarMovimientos = async (params = {}) => {
  const { data } = await api.get('/stock/movimientos', { params });
  return data;
};

// Reportes
export const inventarioActual = async () => {
  const { data } = await api.get('/reportes/inventario');
  return data;
};

export const bajoStock = async () => {
  const { data } = await api.get('/reportes/bajo-stock');
  return data;
};

export const descargarCsv = async () => {
  const { data } = await api.get('/reportes/inventario.csv', { responseType: 'blob' });
  return data;
};

// Auditoria
export const listarAuditoria = async (params = {}) => {
  const { data } = await api.get('/auditoria', { params });
  return data;
};
