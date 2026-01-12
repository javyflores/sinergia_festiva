# Sinergia Festiva (SFC) 🎈🚀
> **"Unidos para los mejores eventos, conectados para crecer."**

Sinergia Festiva es una plataforma **SaaS Multi-tenant** diseñada para la gestión integral de redes de agencias de festejos. El sistema permite la administración de inventarios, logística de eventos, gestión de personal y colaboración B2B entre agencias aliadas en la Gran Caracas.

---

## 🏗️ Arquitectura del Proyecto

El proyecto utiliza una arquitectura de **Monorepo** (o repositorios separados) dividida en:

* **/backend**: API REST robusta construida con NestJS y PostgreSQL.
* **/frontend-web**: Panel administrativo para agencias construido en React.js.
* **/mobile-app**: Aplicación operativa para personal de campo construida en React Native.

---

## 🛠️ Stack Tecnológico

* **Backend:** Node.js, NestJS, TypeScript.
* **Base de Datos:** PostgreSQL con Row Level Security (RLS).
* **Frontend:** React.js, Tailwind CSS, TanStack Query.
* **Mobile:** React Native (Expo), React Navigation.
* **Infraestructura:** Docker, AWS S3 (para fotos de inventario).

---

## 🌟 Características Principales

1.  **Multi-tenancy:** Aislamiento total de datos entre agencias aliadas.
2.  **Inventario Compartido:** Motor de búsqueda de disponibilidad en tiempo real dentro de la red SFC.
3.  **Logística en Tiempo Real:** Seguimiento GPS de transportistas y reportes de hitos (entrega/recogida).
4.  **Gestión Financiera:** Control de pagos, confirmaciones de transferencias y cálculo de comisiones de red (10%).
5.  **Smart Quoting:** Generador de presupuestos en PDF con integración de costos de flete por zona.

## 🔐 Seguridad y Ética de Datos
Este proyecto implementa políticas estrictas de Row Level Security (RLS). Los datos de clientes y finanzas de la Agencia A son inaccesibles para la Agencia B, garantizando la confianza y la sana competencia dentro de la red.


---


## 🚀 Configuración del Entorno de Desarrollo

### Pre-requisitos
* Node.js (v18 o superior)
* Docker & Docker Compose
* PostgreSQL


---


## ✉️ Contacto
* Desarrollador Senior / Lead: Ing. Javy Flores
  javyflores.emprende.ve
* Agencia Impulsora: Vulkanis Party C.A.
* Ubicación: Caracas, Venezuela.