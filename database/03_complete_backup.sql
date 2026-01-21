-- =====================================================
-- Script de Respaldo Completo - YucatanHub
-- Sistema de Gestión de Eventos para Haciendas en Yucatán
-- Base de Datos: Supabase PostgreSQL
-- Proyecto: tarea1 (mbwpgchlabiosjqhguih)
-- =====================================================
-- 
-- Este script incluye:
-- 1. Eliminación segura de tablas existentes
-- 2. Creación completa del esquema (DDL)
-- 3. Inserción de 250 registros de prueba (DML)
-- 
-- Autor: Sistema YucatanHub
-- Fecha: 2026-01-20
-- Versión: 1.0
-- =====================================================

-- =====================================================
-- SECCIÓN 1: LIMPIEZA (Opcional - Comentado por seguridad)
-- =====================================================
-- Descomenta las siguientes líneas solo si quieres eliminar las tablas existentes

-- DROP TABLE IF EXISTS detalles_reserva CASCADE;
-- DROP TABLE IF EXISTS reservas CASCADE;
-- DROP TABLE IF EXISTS servicios CASCADE;
-- DROP TABLE IF EXISTS clientes CASCADE;
-- DROP TABLE IF EXISTS haciendas CASCADE;

-- =====================================================
-- SECCIÓN 2: CREACIÓN DE TABLAS (DDL)
-- =====================================================

-- Tabla: haciendas
CREATE TABLE IF NOT EXISTS haciendas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    municipio VARCHAR(100) NOT NULL,
    capacidad_max INTEGER NOT NULL CHECK (capacidad_max > 0),
    precio_renta DECIMAL(10, 2) NOT NULL CHECK (precio_renta >= 0),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_haciendas_municipio ON haciendas(municipio);
CREATE INDEX idx_haciendas_capacidad ON haciendas(capacidad_max);

-- Tabla: clientes
CREATE TABLE IF NOT EXISTS clientes (
    id SERIAL PRIMARY KEY,
    nombre_completo VARCHAR(255) NOT NULL,
    correo VARCHAR(255) NOT NULL UNIQUE,
    telefono VARCHAR(20) NOT NULL,
    ciudad VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_clientes_correo ON clientes(correo);
CREATE INDEX idx_clientes_ciudad ON clientes(ciudad);

-- Tabla: servicios
CREATE TABLE IF NOT EXISTS servicios (
    id SERIAL PRIMARY KEY,
    nombre_servicio VARCHAR(50) NOT NULL CHECK (nombre_servicio IN ('Boda', 'Tour', 'Pasadía')),
    descripcion TEXT NOT NULL,
    costo_por_persona DECIMAL(10, 2) NOT NULL CHECK (costo_por_persona >= 0),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_servicios_tipo ON servicios(nombre_servicio);

-- Tabla: reservas
CREATE TABLE IF NOT EXISTS reservas (
    id SERIAL PRIMARY KEY,
    hacienda_id INTEGER NOT NULL,
    cliente_id INTEGER NOT NULL,
    fecha_evento DATE NOT NULL,
    estado VARCHAR(20) NOT NULL CHECK (estado IN ('Confirmada', 'Pendiente', 'Cancelada')),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    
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
    
    CONSTRAINT uk_reserva_hacienda_fecha 
        UNIQUE (hacienda_id, fecha_evento)
);

CREATE INDEX idx_reservas_hacienda ON reservas(hacienda_id);
CREATE INDEX idx_reservas_cliente ON reservas(cliente_id);
CREATE INDEX idx_reservas_fecha ON reservas(fecha_evento);
CREATE INDEX idx_reservas_estado ON reservas(estado);

-- Tabla: detalles_reserva
CREATE TABLE IF NOT EXISTS detalles_reserva (
    id SERIAL PRIMARY KEY,
    reserva_id INTEGER NOT NULL,
    servicio_id INTEGER NOT NULL,
    cantidad_personas INTEGER NOT NULL CHECK (cantidad_personas > 0),
    subtotal DECIMAL(10, 2) NOT NULL CHECK (subtotal >= 0),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    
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

CREATE INDEX idx_detalles_reserva ON detalles_reserva(reserva_id);
CREATE INDEX idx_detalles_servicio ON detalles_reserva(servicio_id);

-- Comentarios en las tablas
COMMENT ON TABLE haciendas IS 'Recintos/venues de haciendas disponibles para eventos';
COMMENT ON TABLE clientes IS 'Clientes que realizan reservas de eventos';
COMMENT ON TABLE servicios IS 'Servicios ofrecidos (Boda, Tour, Pasadía)';
COMMENT ON TABLE reservas IS 'Reservas realizadas por clientes';
COMMENT ON TABLE detalles_reserva IS 'Detalles de servicios incluidos en cada reserva';

-- =====================================================
-- SECCIÓN 3: INSERCIÓN DE DATOS (DML)
-- =====================================================

-- Inserción de 50 haciendas
INSERT INTO haciendas (nombre, municipio, capacidad_max, precio_renta) VALUES
('Hacienda Teya', 'Kanasín', 250, 35000.00),
('Hacienda Mucuyché', 'Abalá', 180, 28000.00),
('Hacienda Temozón Sur', 'Abalá', 300, 45000.00),
('Hacienda Misné', 'Mérida', 200, 32000.00),
('Hacienda Xcanatún', 'Mérida', 220, 38000.00),
('Hacienda Chenkú', 'Tekax', 150, 25000.00),
('Hacienda San Pedro Ochil', 'Tecoh', 280, 42000.00),
('Hacienda Sotuta de Peón', 'Tecoh', 350, 48000.00),
('Hacienda Yaxcopoil', 'Umán', 160, 27000.00),
('Hacienda Petac', 'Motul', 120, 22000.00),
('Hacienda Santa Rosa', 'Maxcanú', 190, 30000.00),
('Hacienda Uayamón', 'Campeche', 140, 26000.00),
('Hacienda San Antonio Mulix', 'Umán', 210, 34000.00),
('Hacienda Ticum', 'Izamal', 170, 29000.00),
('Hacienda Katanchel', 'Izamal', 240, 36000.00),
('Hacienda Ochil', 'Mérida', 200, 33000.00),
('Hacienda Hunxectamán', 'Umán', 130, 24000.00),
('Hacienda Tepich', 'Valladolid', 260, 39000.00),
('Hacienda Santa Cruz', 'Mérida', 180, 31000.00),
('Hacienda Tabi', 'Sotuta', 150, 26500.00),
('Hacienda Xocnaceh', 'Hocabá', 175, 28500.00),
('Hacienda Temozón Norte', 'Mérida', 220, 35500.00),
('Hacienda San Ildefonso', 'Tecoh', 190, 31500.00),
('Hacienda Uxmal', 'Uxmal', 300, 46000.00),
('Hacienda Blanca Flor', 'Abalá', 165, 27500.00),
('Hacienda Kancabchén', 'Motul', 145, 25500.00),
('Hacienda Yunku', 'Umán', 200, 32500.00),
('Hacienda Santa María', 'Mérida', 230, 37000.00),
('Hacienda San José Cholul', 'Mérida', 185, 30500.00),
('Hacienda Xcumpich', 'Mérida', 210, 34500.00),
('Hacienda Tankuché', 'Tixkokob', 140, 24500.00),
('Hacienda Chablekal', 'Mérida', 195, 31000.00),
('Hacienda Dzibikak', 'Umán', 160, 27000.00),
('Hacienda San Antonio Tehuit', 'Tecoh', 225, 36500.00),
('Hacienda Sacnicté', 'Izamal', 170, 28000.00),
('Hacienda Xamán', 'Motul', 155, 26000.00),
('Hacienda Acanceh', 'Acanceh', 190, 30000.00),
('Hacienda Hobonil', 'Telchaquillo', 135, 23500.00),
('Hacienda Kochol', 'Tecoh', 245, 38500.00),
('Hacienda San Bernardo', 'Mérida', 215, 35000.00),
('Hacienda Nabalam', 'Umán', 180, 29500.00),
('Hacienda Tekik de Regil', 'Acanceh', 200, 33000.00),
('Hacienda Chunchucmil', 'Maxcanú', 150, 25000.00),
('Hacienda Xlacah', 'Hocabá', 165, 27500.00),
('Hacienda Itzincab', 'Umán', 220, 35500.00),
('Hacienda San Nicolás', 'Mérida', 190, 31000.00),
('Hacienda Tixcuytun', 'Tekax', 175, 28500.00),
('Hacienda Xcuyún', 'Abalá', 205, 33500.00),
('Hacienda Santa Gertrudis', 'Valladolid', 240, 37500.00),
('Hacienda Kinil', 'Izamal', 155, 26500.00);

-- Inserción de 50 clientes
INSERT INTO clientes (nombre_completo, correo, telefono, ciudad) VALUES
('María Guadalupe Pérez González', 'maria.perez@gmail.com', '9991234567', 'Mérida'),
('José Luis Várquez Herrera', 'jose.varquez@hotmail.com', '9992345678', 'Valladolid'),
('Ana Patricia Canto Medina', 'ana.canto@yahoo.com', '9993456789', 'Izamal'),
('Carlos Alberto López Chan', 'carlos.lopez@outlook.com', '9994567890', 'Progreso'),
('Rosa Elena Uc Poot', 'rosa.uc@gmail.com', '9995678901', 'Tekax'),
('Fernando Antonio May Tun', 'fernando.may@hotmail.com', '9996789012', 'Mérida'),
('Silvia Margarita Chi Canul', 'silvia.chi@yahoo.com', '9997890123', 'Umán'),
('Roberto Carlos Dzul Balam', 'roberto.dzul@gmail.com', '9998901234', 'Motul'),
('Laura Isabel Pool Chuc', 'laura.pool@outlook.com', '9999012345', 'Mérida'),
('Miguel Ángel Noh Pech', 'miguel.noh@hotmail.com', '9991123456', 'Tizimín'),
('Gabriela Fernanda Puc Cauich', 'gabriela.puc@gmail.com', '9992234567', 'Kanasín'),
('Jorge Eduardo Cocom Xool', 'jorge.cocom@yahoo.com', '9993345678', 'Ticul'),
('Patricia Alejandra Yam Chable', 'patricia.yam@outlook.com', '9994456789', 'Mérida'),
('Ricardo Alberto Kú Tec', 'ricardo.ku@gmail.com', '9995567890', 'Maxcanú'),
('Verónica Guadalupe Cen May', 'veronica.cen@hotmail.com', '9996678901', 'Acanceh'),
('Héctor Manuel Tzec Balan', 'hector.tzec@yahoo.com', '9997789012', 'Mérida'),
('Diana Laura Cauich Poot', 'diana.cauich@gmail.com', '9998890123', 'Hunucmá'),
('Eduardo José Chan Ek', 'eduardo.chan@outlook.com', '9999901234', 'Izamal'),
('Martha Elena Polanco Uitz', 'martha.polanco@hotmail.com', '9991012345', 'Conkal'),
('Alejandro Rafael Tun Keb', 'alejandro.tun@gmail.com', '9992123456', 'Mérida'),
('Carmen Rosa Euan Chi', 'carmen.euan@yahoo.com', '9993234567', 'Progreso'),
('Daniel Francisco Xiu Caamal', 'daniel.xiu@outlook.com', '9994345678', 'Tekax'),
('Lucía Victoria Canul Pech', 'lucia.canul@gmail.com', '9995456789', 'Valladolid'),
('Raúl Antonio Balam Uc', 'raul.balam@hotmail.com', '9996567890', 'Mérida'),
('Elizabeth Paola Pat May', 'elizabeth.pat@yahoo.com', '9997678901', 'Tixkokob'),
('Arturo Manuel Chuc Noh', 'arturo.chuc@gmail.com', '9998789012', 'Sotuta'),
('Sandra Liliana Dzib Pool', 'sandra.dzib@outlook.com', '9999890123', 'Mérida'),
('Francisco Javier Poot Cocom', 'francisco.poot@hotmail.com', '9991901234', 'Hocabá'),
('Mónica Adriana May Yam', 'monica.may@gmail.com', '9992012345', 'Espita'),
('Alberto Carlos Tec Kú', 'alberto.tec@yahoo.com', '9993123456', 'Mérida'),
('Susana María Balan Cen', 'susana.balan@outlook.com', '9994234567', 'Telchac Puerto'),
('Pablo Ernesto Uitz Tzec', 'pablo.uitz@gmail.com', '9995345678', 'Temax'),
('Teresa de Jesús Keb Cauich', 'teresa.keb@hotmail.com', '9996456789', 'Cuzamá'),
('Gerardo Luis Ek Chan', 'gerardo.ek@yahoo.com', '9997567890', 'Mérida'),
('Claudia Beatriz Caamal Polanco', 'claudia.caamal@gmail.com', '9998678901', 'Oxkutzcab'),
('Sergio Antonio Pech Tun', 'sergio.pech@outlook.com', '9999789012', 'Valladolid'),
('Norma Leticia Chi Euan', 'norma.chi@hotmail.com', '9991890123', 'Mérida'),
('Alfredo Ramón Uc Xiu', 'alfredo.uc@gmail.com', '9992901234', 'Celestún'),
('Gloria Estela May Canul', 'gloria.may@yahoo.com', '9993012345', 'Mayapán'),
('Armando Miguel Pool Balam', 'armando.pool@outlook.com', '9994123456', 'Mérida'),
('Irma Yolanda Noh Pat', 'irma.noh@gmail.com', '9995234567', 'Dzitás'),
('Enrique Arturo Dzul Chuc', 'enrique.dzul@hotmail.com', '9996345678', 'Ek Balam'),
('Leticia Carolina Puc Dzib', 'leticia.puc@yahoo.com', '9997456789', 'Mérida'),
('Ramón Antonio Cocom Poot', 'ramon.cocom@gmail.com', '9998567890', 'Mama'),
('Beatriz Elena Yam May', 'beatriz.yam@outlook.com', '9999678901', 'Tekit'),
('Guillermo José Cen Tec', 'guillermo.cen@hotmail.com', '9991789012', 'Mérida'),
('Victoria Alejandra Tzec Balan', 'victoria.tzec@gmail.com', '9992890123', 'Peto'),
('Mario César Cauich Keb', 'mario.cauich@yahoo.com', '9993901234', 'Chemax'),
('Adriana Sofía Chan Ek', 'adriana.chan@outlook.com', '9994012345', 'Mérida'),
('Luis Fernando Polanco Caamal', 'luis.polanco@gmail.com', '9995123456', 'Tinum');

-- Inserción de 50 servicios
INSERT INTO servicios (nombre_servicio, descripcion, costo_por_persona) VALUES
('Boda', 'Paquete de boda completo con decoración elegante y servicio de banquete gourmet', 1500.00),
('Boda', 'Boda íntima con ceremonia al aire libre y recepción bajo las estrellas', 1200.00),
('Boda', 'Boda tradicional yucateca con música de trova y gastronomía regional', 1350.00),
('Boda', 'Boda campestre con arreglos florales naturales y mobiliario rústico', 1400.00),
('Boda', 'Boda de destino todo incluido: ceremonia, recepción y hospedaje', 1800.00),
('Boda', 'Boda colonial en hacienda histórica con decoración de época', 1650.00),
('Boda', 'Boda moderna con iluminación led y DJ profesional', 1450.00),
('Boda', 'Boda garden party con jardín temático y cocktails especiales', 1550.00),
('Boda', 'Boda civil express con decoración minimalista', 980.00),
('Boda', 'Boda Premium con chef privado y somelier', 2200.00),
('Boda', 'Boda maya con ceremonia ancestral y bendición tradicional', 1300.00),
('Boda', 'Boda romántica con capilla privada y cena a la luz de las velas', 1700.00),
('Boda', 'Boda ecológica con decoración sustentable y menú orgánico', 1400.00),
('Boda', 'Boda vintage con mobiliario antiguo y carruaje de época', 1600.00),
('Boda', 'Boda bohemia con tipi lounge y área de fogata', 1350.00),
('Boda', 'Boda elegante con salón climatizado y pista de baile', 1500.00),
('Boda', 'Boda tropical con decoración caribeña y banda en vivo', 1450.00),
('Boda', 'Boda nocturna con ceremonia bajo la luna llena', 1550.00),
('Boda', 'Boda religiosa con protocolo completo y capilla restaurada', 1400.00),
('Boda', 'Boda Deluxe con suite nupcial incluida y spa para novios', 2500.00),
('Tour', 'Tour histórico por la hacienda con guía especializado en arquitectura colonial', 350.00),
('Tour', 'Recorrido en tranvía por los jardines y cenote privado', 420.00),
('Tour', 'Tour gastronómico con cata de platillos yucatecos y degustación de xtabentún', 480.00),
('Tour', 'Paseo a caballo por los senderos de la hacienda al atardecer', 520.00),
('Tour', 'Tour fotográfico profesional en locaciones icónicas de la hacienda', 650.00),
('Tour', 'Recorrido nocturno con historias y leyendas mayas', 380.00),
('Tour', 'Tour ecológico por la reserva natural con observación de aves', 450.00),
('Tour', 'Visita guiada a cenote secreto con nado incluido', 550.00),
('Tour', 'Tour cultural con demostración de artesanías y bordados yucatecos', 320.00),
('Tour', 'Recorrido en bicicleta por caminos henequeneros históricos', 280.00),
('Tour', 'Tour VIP con acceso exclusivo a áreas privadas y cocktail de bienvenida', 750.00),
('Tour', 'Experiencia henequenera: de la planta al cordelería', 400.00),
('Tour', 'Tour arqueológico con visita a ruinas mayas cercanas', 580.00),
('Tour', 'Paseo romántico en calesa para parejas', 480.00),
('Tour', 'Tour Premium con almuerzo gourmet y recorrido personalizado', 850.00),
('Pasadía', 'Día completo con acceso a alberca, área verde y asadores', 280.00),
('Pasadía', 'Pasadía familiar con juegos infantiles y zona de picnic', 320.00),
('Pasadía', 'Día de campo con renta de palapas y hamacas', 250.00),
('Pasadía', 'Pasadía Premium con buffet incluido y bar abierto', 650.00),
('Pasadía', 'Día recreativo con actividades deportivas y torneos', 380.00),
('Pasadía', 'Pasadía empresarial para team building y dinámicas grupales', 450.00),
('Pasadía', 'Día de relajación con acceso a spa y masajes', 580.00),
('Pasadía', 'Pasadía aventura con tirolesa, rappel y kayak en cenote', 520.00),
('Pasadía', 'Día gastronómico con workshop de cocina yucateca', 480.00),
('Pasadía', 'Pasadía romántica para parejas con cena privada', 720.00),
('Pasadía', 'Día infantil con animadores, piñata y snacks', 350.00),
('Pasadía', 'Pasadía wellness con yoga, meditación y comida saludable', 550.00),
('Pasadía', 'Día de celebración con sonido, DJ y área de baile', 420.00),
('Pasadía', 'Pasadía cultural con talleres de artesanía maya', 380.00),
('Pasadía', 'Día completo VIP con mayordomo personal y servicio exclusivo', 850.00);

-- Inserción de 50 reservas
INSERT INTO reservas (hacienda_id, cliente_id, fecha_evento, estado) VALUES
(1, 1, '2026-03-15', 'Confirmada'),
(2, 2, '2026-04-20', 'Confirmada'),
(3, 3, '2026-05-10', 'Confirmada'),
(4, 4, '2026-06-05', 'Pendiente'),
(5, 5, '2026-07-12', 'Confirmada'),
(6, 6, '2026-08-18', 'Confirmada'),
(7, 7, '2026-09-22', 'Confirmada'),
(8, 8, '2026-10-30', 'Pendiente'),
(9, 9, '2026-02-14', 'Confirmada'),
(10, 10, '2026-03-25', 'Confirmada'),
(11, 11, '2026-04-08', 'Cancelada'),
(12, 12, '2026-05-17', 'Confirmada'),
(13, 13, '2026-06-22', 'Confirmada'),
(14, 14, '2026-07-04', 'Confirmada'),
(15, 15, '2026-08-09', 'Pendiente'),
(16, 16, '2026-09-13', 'Confirmada'),
(17, 17, '2026-10-25', 'Confirmada'),
(18, 18, '2026-11-07', 'Confirmada'),
(19, 19, '2026-12-20', 'Confirmada'),
(20, 20, '2026-02-28', 'Confirmada'),
(21, 21, '2026-03-14', 'Confirmada'),
(22, 22, '2026-04-19', 'Cancelada'),
(23, 23, '2026-05-24', 'Confirmada'),
(24, 24, '2026-06-15', 'Confirmada'),
(25, 25, '2026-07-20', 'Confirmada'),
(26, 26, '2026-08-29', 'Pendiente'),
(27, 27, '2026-09-06', 'Confirmada'),
(28, 28, '2026-10-11', 'Confirmada'),
(29, 29, '2026-11-16', 'Confirmada'),
(30, 30, '2026-12-05', 'Confirmada'),
(31, 31, '2026-02-21', 'Confirmada'),
(32, 32, '2026-03-28', 'Confirmada'),
(33, 33, '2026-04-12', 'Confirmada'),
(34, 34, '2026-05-03', 'Pendiente'),
(35, 35, '2026-06-28', 'Confirmada'),
(36, 36, '2026-07-19', 'Confirmada'),
(37, 37, '2026-08-23', 'Cancelada'),
(38, 38, '2026-09-27', 'Confirmada'),
(39, 39, '2026-10-18', 'Confirmada'),
(40, 40, '2026-11-22', 'Confirmada'),
(41, 41, '2026-12-13', 'Confirmada'),
(42, 42, '2026-02-07', 'Confirmada'),
(43, 43, '2026-03-21', 'Pendiente'),
(44, 44, '2026-04-25', 'Confirmada'),
(45, 45, '2026-05-30', 'Confirmada'),
(46, 46, '2026-06-20', 'Confirmada'),
(47, 47, '2026-07-25', 'Confirmada'),
(48, 48, '2026-08-14', 'Confirmada'),
(49, 49, '2026-09-19', 'Confirmada'),
(50, 50, '2026-10-24', 'Confirmada');

-- Inserción de 50 detalles de reserva
INSERT INTO detalles_reserva (reserva_id, servicio_id, cantidad_personas, subtotal) VALUES
(1, 1, 120, 180000.00),
(2, 3, 80, 108000.00),
(3, 5, 150, 270000.00),
(4, 21, 25, 8750.00),
(5, 2, 95, 114000.00),
(6, 4, 110, 154000.00),
(7, 36, 60, 16800.00),
(8, 22, 30, 12600.00),
(9, 7, 100, 145000.00),
(10, 12, 85, 144500.00),
(11, 38, 45, 11250.00),
(12, 6, 130, 214500.00),
(13, 23, 20, 9600.00),
(14, 41, 35, 12250.00),
(15, 8, 105, 162750.00),
(16, 13, 75, 105000.00),
(17, 42, 50, 29000.00),
(18, 24, 15, 7800.00),
(19, 10, 140, 308000.00),
(20, 37, 70, 45500.00),
(21, 14, 90, 144000.00),
(22, 25, 12, 7800.00),
(23, 43, 55, 26400.00),
(24, 11, 100, 130000.00),
(25, 26, 18, 6840.00),
(26, 44, 40, 22080.00),
(27, 15, 85, 114750.00),
(28, 27, 22, 9900.00),
(29, 39, 65, 46800.00),
(30, 16, 115, 172500.00),
(31, 28, 28, 15400.00),
(32, 40, 48, 16800.00),
(33, 17, 95, 137750.00),
(34, 29, 16, 5120.00),
(35, 45, 32, 13440.00),
(36, 18, 88, 136400.00),
(37, 30, 14, 3920.00),
(38, 46, 52, 21840.00),
(39, 19, 102, 142800.00),
(40, 31, 10, 7500.00),
(41, 47, 38, 14440.00),
(42, 20, 125, 312500.00),
(43, 32, 35, 14000.00),
(44, 48, 42, 20160.00),
(45, 33, 24, 13920.00),
(46, 49, 26, 9100.00),
(47, 34, 8, 3840.00),
(48, 50, 15, 12750.00),
(49, 35, 18, 15300.00),
(50, 9, 72, 70560.00);

-- =====================================================
-- Verificación de datos insertados
-- =====================================================

SELECT 'Haciendas insertadas: ' || COUNT(*) as resultado FROM haciendas;
SELECT 'Clientes insertados: ' || COUNT(*) as resultado FROM clientes;
SELECT 'Servicios insertados: ' || COUNT(*) as resultado FROM servicios;
SELECT 'Reservas insertadas: ' || COUNT(*) as resultado FROM reservas;
SELECT 'Detalles insertados: ' || COUNT(*) as resultado FROM detalles_reserva;

-- =====================================================
-- Fin del Script de Respaldo Completo
-- Total de registros: 250 (50 por cada tabla)
-- =====================================================
