import { useEffect, useState } from 'react';
import Login from './components/Login.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import MovimientosStock from './components/MovimientosStock.jsx';
import ReportesInventario from './components/ReportesInventario.jsx';
import AuditoriaLog from './components/AuditoriaLog.jsx';
import { setAuthToken } from './services/api.js';
import './styles.css';

const VISTAS = {
  CATALOGO: 'catalogo',
  STOCK: 'stock',
  REPORTES: 'reportes',
  AUDITORIA: 'auditoria'
};

function App() {
  const [auth, setAuth] = useState(() => {
    const saved = localStorage.getItem('inventario-auth');
    return saved ? JSON.parse(saved) : null;
  });
  const [vista, setVista] = useState(VISTAS.CATALOGO);

  useEffect(() => {
    if (auth?.token) {
      setAuthToken(auth.token);
    }
  }, [auth]);

  const handleLogin = (data) => {
    const payload = { token: data.token, username: data.username, rol: data.rol };
    localStorage.setItem('inventario-auth', JSON.stringify(payload));
    setAuth(payload);
    setAuthToken(data.token);
  };

  const logout = () => {
    localStorage.removeItem('inventario-auth');
    setAuth(null);
    setAuthToken(null);
  };

  if (!auth) {
    return (
      <div className="app-shell">
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  const esAdmin = auth.rol === 'ADMIN';

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Inventario de Ferreteria</h1>
          <p style={{ color: '#475569' }}>Usuario: {auth.username} ({auth.rol})</p>
        </div>
        <div className="nav-actions">
          <button className={vista === VISTAS.CATALOGO ? 'btn' : 'btn secondary'} onClick={() => setVista(VISTAS.CATALOGO)}>
            Catalogo
          </button>
          <button className={vista === VISTAS.STOCK ? 'btn' : 'btn secondary'} onClick={() => setVista(VISTAS.STOCK)}>
            Stock
          </button>
          <button className={vista === VISTAS.REPORTES ? 'btn' : 'btn secondary'} onClick={() => setVista(VISTAS.REPORTES)}>
            Reportes
          </button>
          {auth.rol === 'ADMIN' && (
            <button className={vista === VISTAS.AUDITORIA ? 'btn' : 'btn secondary'} onClick={() => setVista(VISTAS.AUDITORIA)}>
              Auditoria
            </button>
          )}
          <button className="btn danger" onClick={logout}>
            Salir
          </button>
        </div>
      </header>

      {vista === VISTAS.CATALOGO && <CatalogPage puedeGestionarCatalogo={esAdmin} />}
      {vista === VISTAS.STOCK && <MovimientosStock />}
      {vista === VISTAS.REPORTES && <ReportesInventario />}
      {vista === VISTAS.AUDITORIA && esAdmin && <AuditoriaLog />}
    </div>
  );
}

export default App;
