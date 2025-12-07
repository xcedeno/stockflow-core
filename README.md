<div align="center">

# 📦 StockFlow Core
### Sistema de Inventario y Facturación (Mini ERP)

> **Financiero • Relacional • Reportes PDF**

![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=for-the-badge&logo=flask&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-336791?style=for-the-badge&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</div>

---

## 📖 Descripción

**StockFlow** es una plataforma de gestión empresarial diseñada para administrar el ciclo de vida de productos y ventas. A diferencia de gestores de tareas simples, este sistema implementa lógica de negocio compleja para garantizar la integridad financiera.

El proyecto simula un entorno de producción real utilizando **PostgreSQL** para manejar relaciones estrictas, control de stock (entradas/salidas) y generación de facturas legales en formato digital.

---

## 🛠️ Stack Tecnológico (Nivel 2)

| Área | Tecnología | Propósito en el Proyecto |
| :--- | :--- | :--- |
| **Base de Datos** | 🐘 **PostgreSQL** | Motor relacional robusto para integridad de transacciones financieras. |
| **Backend** | 🐍 **Flask + Psycopg2** | API REST con drivers nativos de Postgres y SQLAlchemy. |
| **Frontend** | ⚛️ **React + Vite** | Interfaz de gestión administrativa (Dashboard & POS). |
| **Infraestructura** | 🐳 **Docker Compose** | Stack de 3 servicios: `db`, `backend`, `frontend`. |
| **Reportes** | 📄 **ReportLab** (Futuro) | Generación de PDFs para facturación y reportes de inventario. |

---

## ⚡ Instalación y Despliegue

### 1. Prerrequisitos
* Docker Desktop.
* Git.

### 2. Levantar la Infraestructura
Este comando levantará la base de datos PostgreSQL, el Backend y el Frontend simultáneamente.

```bash
docker-compose up --build

stockflow-core/
├── 🐳 docker-compose.yml      # Orquestador de 3 servicios
├── 📂 backend/                
│   ├── src/config.py          # Conexión via DATABASE_URL
│   ├── requirements.txt       # Incluye psycopg2-binary
│   └── Dockerfile             # Python 3.11 Slim
└── 📂 frontend/               
    ├── vite.config.js         # Configurado para Docker Host
    └── Dockerfile             # Node 20 Alpine

    **Sprint 2: Modelado Relacional (Completado)**
- [x] Arquitectura de Modelos Modular (`models/auth.py`, `models/inventory.py`, `models/sales.py`).
- [x] Definición de Tablas Maestras:
  - `User` (Roles y Auth).
  - `Client` (Datos fiscales).
  - `Category` & `Product` (Inventario).
- [x] Definición de Tablas Transaccionales:
  - `Invoice` (Cabecera de Factura).
  - `InvoiceItem` (Detalle de Factura con integridad referencial).
- [x] Migración exitosa a PostgreSQL usando Alembic.


**Sprint 3: API de Inventario (Completado)**
- [x] Implementación de `inventory.py` Blueprint.
- [x] Endpoint `POST /categories`: Validación de duplicados y persistencia.
- [x] Endpoint `POST /products`: Validación de SKU único y Foreign Key de categoría.
- [x] Serialización JSON de productos (`to_dict`).

**Sprint 4: Frontend de Gestión (Completado)**
- [x] Configuración de cliente HTTP (`Axios`) con URL base dinámica.
- [x] Componente `CategoryManager`: Interfaz para creación rápida de categorías.
- [x] Componente `ProductManager`:
    - Listado tabular de stock en tiempo real.
    - Formulario de alta de productos con selectores dinámicos.
- [x] UX/UI: Panel administrativo con actualización automática (Hot Refresh) tras cada acción.

**Sprint 5: Motor de Ventas & POS (En Progreso)**
    *Fase 1: Backend & Lógica Transaccional (Completado)*
- [x] Implementación del Blueprint `sales.py`.
- [x] Lógica ACID: La creación de factura y el descuento de inventario ocurren en una única transacción atómica.
- [x] Endpoint `POST /api/sales/invoices`:
- Validación de stock disponible antes de la venta.
- Cálculo automático de subtotales y totales.
- [x] Módulo de Autenticación (`auth.py`): Registro de vendedores (`seller`).
- [x] Generación de datos semilla (Primer usuario vendedor creado).

*Fase 2: Frontend & UX*
- [x] Componente `POSSystem`:
  - Interfaz de "Caja" dividida (Catálogo vs. Ticket).
  - Lógica de Carrito de Compras en memoria (React State).
  - Cálculo de totales en tiempo real.
- [x] Integración Transaccional:
  - Comunicación con endpoint de ventas.
  - Actualización automática de inventario tras la venta.
- [x] Navegación: Sistema de pestañas para alternar entre Gestión y Venta.