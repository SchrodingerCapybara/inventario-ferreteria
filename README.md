# Inventario Modular MVC - Segundo Avance

Sistema de Gestion de Inventario para ferreteria desarrollado en Spring Boot 3 + React 18 + MySQL, mostrando los cinco componentes solicitados: Catalogo, Stock, Reportes, Auditoria y Seguridad (JWT). Arquitectura MVC con servicios reutilizables y SPA basica.

## Componentes y endpoints

- **Seguridad**: `/auth/login` (JWT), `/api/usuarios` (ADMIN). Roles: ADMIN (todo) / OPERADOR (stock, reportes, consulta catalogo).
- **Catalogo**: `/api/productos` y `/api/categorias` (CRUD, filtro `?filtro=nombre|sku|categoria`).
- **Stock**: `/api/stock/movimientos` (POST registrar entrada/salida, GET listar por producto o rango).
- **Reportes**: `/api/reportes/inventario`, `/api/reportes/bajo-stock`, `/api/reportes/inventario.csv` (CSV).
- **Auditoria**: `/api/auditoria` (ADMIN, filtro por usuario/rango).

## Estructura
```
backend/
  model/ (Producto, Categoria, MovimientoStock, Usuario, Auditoria)
  repository/ (JPA por entidad)
  service/
    ProductoService (catalogo), CategoriaService
    StockService (movimientos), ReportesService
    AuditoriaService (transversal), SeguridadService (auth)
  controller/ (por componente) + RestExceptionHandler
  security/ (JWT util, filtro, config Spring Security)
  resources/ application.properties, data.sql (semillas)
frontend/ (Vite + React 18)
  services/api.js (cliente Axios con token)
  components/ Login, Catalogo (ProductForm, ProductList, CategoryManager, SearchBar),
              MovimientosStock, ReportesInventario, AuditoriaLog
  pages/CatalogPage.jsx (vista principal de catalogo)
docker-compose.yml (MySQL + backend + frontend)
```

## Ejecucion rapida

### Con Docker Compose
Requisitos: Docker y docker compose.
```bash
docker compose up --build
```
Servicios:
- MySQL: `localhost:3306` (root/inventario, DB `inventario_db`)
- Backend: `http://localhost:8080/api`
- Frontend: `http://localhost:5173`

### Local (sin Docker)
Backend (Java 17):
```bash
cd backend
mvnw.cmd spring-boot:run   # Windows
./mvnw spring-boot:run     # Unix/macOS
```
Frontend (Node 20):
```bash
cd frontend
npm install
npm run dev   # http://localhost:5173 (proxy /api -> 8080)
```

Credenciales semilla (`backend/src/main/resources/data.sql`):
- admin / **admin123** (ADMIN)
- operador / **oper123** (OPERADOR)

## Flujo MVC / componentes
- React (vista) consume API con JWT (header `Authorization: Bearer <token>`).
- Controladores Spring delegan a servicios por componente (catalogo, stock, reportes, seguridad).
- Servicios usan repositorios JPA (modelo/persistencia) y registran auditoria transversalmente.

## Notas de validacion
- Producto: SKU y nombre unicos, precio > 0, stockActual/stockMinimo >= 0, categoria activa requerida, flag activo.
- Stock: no permite salidas que dejen stock negativo.
- Reportes: inventario actual, bajo stock (stockActual <= stockMinimo), descarga CSV.
- Auditoria: registra operaciones clave (login, CRUD, movimientos).

## Evidencia sugerida
1. Login como admin y crear/editar producto y categoria, verificar auditoria.
2. Registrar movimientos (operador o admin) y validar stock y bajo-stock.
3. Descargar CSV desde reportes y consultar auditoria filtrando por usuario.
