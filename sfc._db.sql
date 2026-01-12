-- Sinergia Festiva Caracas (SFC) - Base de Datos Core
-- Basado en el motor Vulkanis Party Evolution
-- Version: 1.0 (2025)

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- 1. ESTRUCTURA DE LA RED (TENANTS)
-- ==========================================

CREATE TABLE public.agencias (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    nombre character varying(100) NOT NULL,
    rif character varying(20) UNIQUE NOT NULL,
    correo_contacto character varying(100),
    telefono_contacto character varying(20),
    direccion_oficina text,
    estado_suscripcion character varying(20) DEFAULT 'activo', -- activo, suspendido
    "createdAt" timestamp with time zone DEFAULT now()
);

-- ==========================================
-- 2. GESTIÓN DE ACCESO Y ROLES
-- ==========================================

CREATE TABLE public.roles (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    nombre character varying(50) NOT NULL UNIQUE, -- Admin, Asesor, Productor, etc.
    descripcion text,
    "createdAt" timestamp with time zone DEFAULT now()
);

CREATE TABLE public.usuarios (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    id_agencia uuid REFERENCES public.agencias(id) ON DELETE CASCADE,
    id_rol uuid REFERENCES public.roles(id),
    nombre character varying(50) NOT NULL,
    apellido character varying(50),
    correo_electronico character varying(100) UNIQUE NOT NULL,
    hash_contrasena text NOT NULL,
    numero_telefono character varying(20),
    estado character varying(20) DEFAULT 'activo',
    url_foto_perfil text,
    "createdAt" timestamp with time zone DEFAULT now(),
    "updatedAt" timestamp with time zone DEFAULT now()
);

-- ==========================================
-- 3. CATÁLOGO E INVENTARIO (NÚCLEO DEL NEGOCIO)
-- ==========================================

CREATE TABLE public.servicios (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    id_agencia uuid REFERENCES public.agencias(id) ON DELETE CASCADE,
    nombre character varying(100) NOT NULL,
    descripcion text,
    tipo character varying(50) NOT NULL, -- inflable, comida, decoracion, etc.
    precio_base numeric(10,2),
    unidad_precio character varying(30), -- por_hora, por_evento
    requiere_operador boolean DEFAULT false,
    requiere_transporte boolean DEFAULT true,
    controlado_inventario boolean DEFAULT true,
    es_compartido_red boolean DEFAULT false, -- Clave para Sinergia Festiva
    urls_imagenes json,
    esta_activo boolean DEFAULT true,
    "createdAt" timestamp with time zone DEFAULT now()
);

CREATE TABLE public.inventario_unidades (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    id_servicio uuid REFERENCES public.servicios(id) ON DELETE CASCADE,
    id_agencia uuid REFERENCES public.agencias(id) ON DELETE CASCADE,
    numero_serie character varying(50),
    estado character varying(30) DEFAULT 'disponible', -- disponible, mantenimiento, alquilado
    ubicacion_actual text,
    "createdAt" timestamp with time zone DEFAULT now()
);

-- ==========================================
-- 4. FLUJO DE VENTAS Y EVENTOS
-- ==========================================

CREATE TABLE public.eventos (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    id_agencia uuid REFERENCES public.agencias(id) ON DELETE CASCADE,
    id_cliente uuid REFERENCES public.usuarios(id),
    id_asesor uuid REFERENCES public.usuarios(id),
    id_productor uuid REFERENCES public.usuarios(id),
    nombre_evento character varying(100) NOT NULL,
    estado character varying(30) DEFAULT 'cotizacion', -- cotizacion, reservado, en_curso, finalizado
    fecha_evento date NOT NULL,
    hora_inicio time without time zone NOT NULL,
    hora_fin time without time zone NOT NULL,
    direccion_entrega text NOT NULL,
    precio_total numeric(10,2) NOT NULL,
    notas_internas text,
    "createdAt" timestamp with time zone DEFAULT now(),
    "updatedAt" timestamp with time zone DEFAULT now()
);

CREATE TABLE public.servicios_evento (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    id_evento uuid REFERENCES public.eventos(id) ON DELETE CASCADE,
    id_servicio uuid REFERENCES public.servicios(id),
    id_unidad_asignada uuid REFERENCES public.inventario_unidades(id),
    id_personal_asignado uuid REFERENCES public.usuarios(id),
    cantidad integer DEFAULT 1,
    precio_final numeric(10,2) NOT NULL,
    estado_servicio character varying(30) DEFAULT 'pendiente'
);

-- ==========================================
-- 5. FINANZAS Y PAGOS
-- ==========================================

CREATE TABLE public.pagos (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    id_agencia uuid REFERENCES public.agencias(id) ON DELETE CASCADE,
    id_evento uuid REFERENCES public.eventos(id) ON DELETE CASCADE,
    monto numeric(10,2) NOT NULL,
    metodo_pago character varying(30), -- transferencia, pago_movil, efectivo
    referencia_transaccion text,
    estado character varying(30) DEFAULT 'pendiente', -- pendiente, confirmado, rechazado
    id_confirmado_por uuid REFERENCES public.usuarios(id),
    fecha_pago timestamp with time zone DEFAULT now()
);

-- ==========================================
-- 6. LOGÍSTICA Y TRANSPORTE
-- ==========================================

CREATE TABLE public.solicitudes_transporte (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    id_agencia uuid REFERENCES public.agencias(id) ON DELETE CASCADE,
    id_evento uuid REFERENCES public.eventos(id) ON DELETE CASCADE,
    id_transportista uuid REFERENCES public.usuarios(id),
    tipo_vehiculo character varying(30),
    costo_transporte numeric(10,2),
    estado character varying(30) DEFAULT 'pendiente', -- pendiente, en_ruta, entregado
    "createdAt" timestamp with time zone DEFAULT now()
);

-- ==========================================
-- 7. DATA INICIAL (SEED)
-- ==========================================

-- Roles base
INSERT INTO public.roles (nombre, descripcion) VALUES 
('CEO', 'Dueño de agencia con acceso total'),
('Asesor', 'Encargado de ventas y cotizaciones'),
('Productor', 'Coordinador logístico en sitio'),
('Transportista', 'Encargado de traslados'),
('Cliente', 'Usuario final del servicio');

-- Mi Agencia (Vulkanis)
INSERT INTO public.agencias (nombre, rif, correo_contacto) 
VALUES ('Vulkanis Party C.A.', 'J-12345678-0', 'vulkanisparty@gmail.com');
