<div align="center">

# 📦 StockFlow Core
### Sistema de Gestión de Inventario y Facturación (Mini ERP)

> **Financiero • Relacional • Reportes PDF**

![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.0-000000?style=for-the-badge&logo=flask&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-336791?style=for-the-badge&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</div>

---

## 📖 Descripción

**StockFlow** es una plataforma de gestión empresarial diseñada para administrar el ciclo de vida de productos y ventas en un entorno controlado. A diferencia de gestores de tareas simples, este sistema implementa **lógica de negocio compleja** para garantizar la integridad financiera, el control de stock ACID y la generación de documentos fiscales.

El proyecto simula un entorno de producción real, orquestado completamente con Docker.

---

## 🚀 Características Principales

*   **Gestión de Inventario**: Control de stock en tiempo real, categorías y validación de productos.
*   **Punto de Venta (POS)**: Interfaz de caja rápida con cálculo de totales y carrito de compras.
*   **Facturación PDF**: Generación automática de tickets de venta en formato PDF descargable.
*   **Integridad de Datos**: Uso de transacciones atómicas para asegurar que el stock y la facturación siempre cuadren.
*   **Arquitectura Moderna**: Backend RESTful (Flask) y Frontend Reactivo (Vite + React).

---

## 🛠️ Stack Tecnológico

| Área | Tecnología | Propósito en el Proyecto |
| :--- | :--- | :--- |
| **Base de Datos** | 🐘 **PostgreSQL** | Motor relacional robusto para integridad de transacciones financieras. |
| **Backend** | 🐍 **Flask + SQLAlchemy** | API REST, ORM y migraciones con Alembic. |
| **Frontend** | ⚛️ **React + Vite** | SPA rápida para gestión administrativa y POS. |
| **Infraestructura** | 🐳 **Docker Compose** | Stack de 3 servicios: `db`, `backend`, `frontend`. |
| **Reportes** | 📄 **ReportLab** | Motor de generación de PDFs en memoria. |

---

## 📂 Estructura del Proyecto

```bash
stockflow-core/
├── 🐳 docker-compose.yml       # Orquestador de servicios
├── 📂 backend/
│   ├── src/
│   │   ├── api/                # Blueprints (Rutas: auth, inventory, sales)
│   │   ├── models/             # Modelos SQLAlchemy
│   │   ├── services/           # Lógica compleja (PDF, etc.)
│   │   └── __init__.py         # App Factory
│   └── Dockerfile
└── 📂 frontend/
    ├── src/
    │   ├── components/         # Managers y POS System
    │   └── services/           # Cliente Axios
    └── Dockerfile
```

---

## ⚡ Instalación y Despliegue

### 1. Prerrequisitos
*   **Docker Desktop** instalado y corriendo.
*   **Git** para clonar el repositorio.

### 2. Ejecución Rápida
Levanta todo el entorno con un solo comando:

```bash
docker-compose up --build
```

*   **API Backend**: `http://localhost:5000`
*   **Frontend (App)**: `http://localhost:5173`
*   **Base de Datos**: Puerto `5432`

---

## 🗺️ Roadmap de Desarrollo (Sprints)

<details open>
<summary><strong>✅ Sprint 2: Modelado Relacional</strong></summary>

- [x] Arquitectura de Modelos Modular (`models/auth.py`, `models/inventory.py`, `models/sales.py`).
- [x] Tablas Maestras: `User`, `Client`, `Category`, `Product`.
- [x] Tablas Transaccionales: `Invoice`, `InvoiceItem`.
- [x] Migración exitosa a PostgreSQL usando Alembic.
</details>

<details open>
<summary><strong>✅ Sprint 3: API de Inventario</strong></summary>

- [x] Implementación de `inventory.py` Blueprint.
- [x] Endpoint `POST /categories`: Validación de duplicados.
- [x] Endpoint `POST /products`: Validación de SKU y Categoría.
</details>

<details open>
<summary><strong>✅ Sprint 4: Frontend de Gestión</strong></summary>

- [x] Configuración de Axios.
- [x] **CategoryManager**: Creación rápida de categorías.
- [x] **ProductManager**: Listado y alta de productos con selectores.
- [x] UX: Hot Refresh tras acciones.
</details>

<details open>
<summary><strong>✅ Sprint 5: Motor de Ventas & POS</strong></summary>

- [x] **Backend**: Endpoint Transaccional `POST /sales/invoices`.
- [x] Control de Stock ACID.
- [x] **Frontend**: Componente `POSSystem` (Carrito, Totales, Checkout).
- [x] Sistema de Pestañas (Gestión vs. POS).
</details>

<details open>
<summary><strong>✅ Sprint 6: Reportes y Documentación</strong></summary>

- [x] Integración de **ReportLab**.
- [x] Diseño de Factura PDF con datos fiscales.
- [x] Endpoint de descarga binaria.
- [x] Integración en POS: Botón "Descargar Factura" post-venta.
</details>

---

## 📡 Referencia Rápida de API

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/inventory/products` | Listar productos disponibles. |
| `POST` | `/api/inventory/products` | Crear nuevo producto. |
| `POST` | `/api/sales/invoices` | Registrar una venta (requiere items). |
| `GET` | `/api/sales/invoices/<id>/pdf` | Descargar PDF de factura. |

---
<div align="center">
    <sub>Desarrollado con ❤️ para Demo Técnica</sub>
</div>