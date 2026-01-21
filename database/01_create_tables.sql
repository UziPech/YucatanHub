-- =====================================================
-- Script SQL DDL - YucatanHub
-- Creación de Tablas para Sistema de Gestión de Eventos
-- Base de Datos: Supabase PostgreSQL
-- Proyecto: tarea1 (mbwpgchlabiosjqhguih)
-- =====================================================

-- Tabla: haciendas
-- Almacena información de los recintos/haciendas disponibles
CREATE TABLE IF NOT EXISTS haciendas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    municipio VARCHAR(100) NOT NULL,
    capacidad_max INTEGER NOT NULL CHECK (capacidad_max > 0),
    precio_renta DECIMAL(10, 2) NOT NULL CHECK (precio_renta >= 0),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Índices para haciendas
CREATE INDEX idx_haciendas_municipio ON haciendas(municipio);
CREATE INDEX idx_haciendas_capacidad ON haciendas(capacidad_max);

-- Tabla: clientes
-- Almacena información de los clientes que realizan reservas
CREATE TABLE IF NOT EXISTS clientes (
    id SERIAL PRIMARY KEY,
    nombre_completo VARCHAR(255) NOT NULL,
    correo VARCHAR(255) NOT NULL UNIQUE,
    telefono VARCHAR(20) NOT NULL,
    ciudad VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Índices para clientes
CREATE INDEX idx_clientes_correo ON clientes(correo);
CREATE INDEX idx_clientes_ciudad ON clientes(ciudad);

-- Tabla: servicios
-- Almacena los diferentes tipos de servicios ofrecidos
CREATE TABLE IF NOT EXISTS servicios (
    id SERIAL PRIMARY KEY,
    nombre_servicio VARCHAR(50) NOT NULL CHECK (nombre_servicio IN ('Boda', 'Tour', 'Pasadía')),
    descripcion TEXT NOT NULL,
    costo_por_persona DECIMAL(10, 2) NOT NULL CHECK (costo_por_persona >= 0),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Índice para servicios
CREATE INDEX idx_servicios_tipo ON servicios(nombre_servicio);

-- Tabla: reservas
-- Almacena las reservas realizadas por los clientes
CREATE TABLE IF NOT EXISTS reservas (
    id SERIAL PRIMARY KEY,
    hacienda_id INTEGER NOT NULL,
    cliente_id INTEGER NOT NULL,
    fecha_evento DATE NOT NULL,
    estado VARCHAR(20) NOT NULL CHECK (estado IN ('Confirmada', 'Pendiente', 'Cancelada')),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    
    -- Llaves foráneas
    CONSTRAINT fk_reservas_hacienda
        FOREIGN KEY (hacienda_id) 
        REFERENCES haciendas(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    
    CONSTRAINT fk_reservas_cliente
        FOREIGN KEY (cliente_id)
        REFERENCES clientes(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    
    -- Restricción: no se pueden hacer dos reservas en la misma hacienda el mismo día
    CONSTRAINT uk_reserva_hacienda_fecha 
        UNIQUE (hacienda_id, fecha_evento)
);

-- Índices para reservas
CREATE INDEX idx_reservas_hacienda ON reservas(hacienda_id);
CREATE INDEX idx_reservas_cliente ON reservas(cliente_id);
CREATE INDEX idx_reservas_fecha ON reservas(fecha_evento);
CREATE INDEX idx_reservas_estado ON reservas(estado);

-- Tabla: detalles_reserva
-- Almacena los detalles específicos de servicios en cada reserva
CREATE TABLE IF NOT EXISTS detalles_reserva (
    id SERIAL PRIMARY KEY,
    reserva_id INTEGER NOT NULL,
    servicio_id INTEGER NOT NULL,
    cantidad_personas INTEGER NOT NULL CHECK (cantidad_personas > 0),
    subtotal DECIMAL(10, 2) NOT NULL CHECK (subtotal >= 0),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    
    -- Llaves foráneas
    CONSTRAINT fk_detalles_reserva
        FOREIGN KEY (reserva_id)
        REFERENCES reservas(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    
    CONSTRAINT fk_detalles_servicio
        FOREIGN KEY (servicio_id)
        REFERENCES servicios(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

-- Índices para detalles_reserva
CREATE INDEX idx_detalles_reserva ON detalles_reserva(reserva_id);
CREATE INDEX idx_detalles_servicio ON detalles_reserva(servicio_id);

-- =====================================================
-- Comentarios en las tablas
-- =====================================================

COMMENT ON TABLE haciendas IS 'Recintos/venues de haciendas disponibles para eventos';
COMMENT ON TABLE clientes IS 'Clientes que realizan reservas de eventos';
COMMENT ON TABLE servicios IS 'Servicios ofrecidos (Boda, Tour, Pasadía)';
COMMENT ON TABLE reservas IS 'Reservas realizadas por clientes';
COMMENT ON TABLE detalles_reserva IS 'Detalles de servicios incluidos en cada reserva';

-- =====================================================
-- Fin del Script DDL
-- =====================================================
