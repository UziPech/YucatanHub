# YucatanHub - Scripts de Base de Datos

Sistema de Gestión de Eventos para Haciendas en Yucatán

## 📋 Contenido

Este directorio contiene los scripts SQL para crear y poblar la base de datos del proyecto YucatanHub en Supabase.

## 📁 Archivos

### 1. `01_create_tables.sql`
Script DDL (Data Definition Language) que crea la estructura completa de la base de datos.

**Contiene:**
- Definición de 5 tablas (haciendas, clientes, servicios, reservas, detalles_reserva)
- Constraints y validaciones
- Llaves foráneas con integridad referencial
- 8 índices para optimización
- Comentarios descriptivos

**Uso:**
```sql
-- Ejecutar en Supabase SQL Editor
-- Este script usa IF NOT EXISTS, es seguro ejecutarlo múltiples veces
```

### 2. `02_insert_data.sql`
Script DML (Data Manipulation Language) que inserta datos de prueba realistas.

**Contiene:**
- 50 haciendas de Yucatán (nombres reales, municipios auténticos)
- 50 clientes (nombres mexicanos con apellidos mayas)
- 50 servicios (Bodas, Tours, Pasadías)
- 50 reservas (distribuidas en 2026)
- 50 detalles de reserva (con subtotales calculados)

**Total:** 250 registros

**Uso:**
```sql
-- Ejecutar DESPUÉS de 01_create_tables.sql
-- Solo ejecutar UNA vez para evitar duplicados
```

### 3. `03_complete_backup.sql`
Script de respaldo completo que combina DDL + DML.

**Contiene:**
- Todo el contenido de 01_create_tables.sql
- Todo el contenido de 02_insert_data.sql
- Queries de verificación al final

**Uso:**
```sql
-- Opción 1: Para crear toda la BD desde cero
-- Opción 2: Para restaurar la BD completa

-- ADVERTENCIA: Descomenta las líneas DROP TABLE solo si
-- estás SEGURO de querer eliminar las tablas existentes
```

## 🚀 Guía de Instalación

### Opción A: Instalación Completa (Recomendada)

1. Abre Supabase Dashboard
2. Ve a SQL Editor
3. Copia y pega el contenido de `03_complete_backup.sql`
4. Ejecuta el script
5. Verifica con los queries al final del script

### Opción B: Instalación Paso a Paso

1. **Crear las tablas:**
   ```sql
   -- Ejecuta 01_create_tables.sql
   ```

2. **Insertar los datos:**
   ```sql
   -- Ejecuta 02_insert_data.sql
   ```

3. **Verificar:**
   ```sql
   SELECT COUNT(*) FROM haciendas;         -- Debe retornar 50
   SELECT COUNT(*) FROM clientes;          -- Debe retornar 50
   SELECT COUNT(*) FROM servicios;         -- Debe retornar 50
   SELECT COUNT(*) FROM reservas;          -- Debe retornar 50
   SELECT COUNT(*) FROM detalles_reserva;  -- Debe retornar 50
   ```

## 📊 Esquema de Base de Datos

```
haciendas (50 registros)
    ├── id (PK)
    ├── nombre
    ├── municipio
    ├── capacidad_max
    └── precio_renta

clientes (50 registros)
    ├── id (PK)
    ├── nombre_completo
    ├── correo (UNIQUE)
    ├── telefono
    └── ciudad

servicios (50 registros)
    ├── id (PK)
    ├── nombre_servicio (Boda|Tour|Pasadía)
    ├── descripcion
    └── costo_por_persona

reservas (50 registros)
    ├── id (PK)
    ├── hacienda_id (FK → haciendas)
    ├── cliente_id (FK → clientes)
    ├── fecha_evento
    └── estado (Confirmada|Pendiente|Cancelada)

detalles_reserva (50 registros)
    ├── id (PK)
    ├── reserva_id (FK → reservas)
    ├── servicio_id (FK → servicios)
    ├── cantidad_personas
    └── subtotal
```

## 🔍 Consultas de Ejemplo

### Consultas Monotablas

```sql
-- Haciendas en Mérida con capacidad > 200
SELECT * FROM haciendas 
WHERE municipio = 'Mérida' AND capacidad_max > 200
ORDER BY precio_renta DESC;

-- Promedio de precio de renta por municipio
SELECT municipio, 
       COUNT(*) as total_haciendas,
       AVG(precio_renta) as precio_promedio
FROM haciendas
GROUP BY municipio
ORDER BY precio_promedio DESC;

-- Servicios de Boda ordenados por precio
SELECT * FROM servicios
WHERE nombre_servicio = 'Boda'
ORDER BY costo_por_persona DESC;
```

### Consultas Multitablas

```sql
-- Reservas con información completa del cliente y hacienda
SELECT 
    r.id as reserva_id,
    c.nombre_completo as cliente,
    h.nombre as hacienda,
    r.fecha_evento,
    r.estado
FROM reservas r
INNER JOIN clientes c ON r.cliente_id = c.id
INNER JOIN haciendas h ON r.hacienda_id = h.id
WHERE r.estado = 'Confirmada'
ORDER BY r.fecha_evento;

-- Total de ingresos por tipo de servicio
SELECT 
    s.nombre_servicio,
    COUNT(dr.id) as total_ventas,
    SUM(dr.subtotal) as ingresos_totales,
    AVG(dr.cantidad_personas) as promedio_personas
FROM servicios s
INNER JOIN detalles_reserva dr ON s.id = dr.servicio_id
GROUP BY s.nombre_servicio
ORDER BY ingresos_totales DESC;

-- Clientes con más de una reserva
SELECT 
    c.nombre_completo,
    c.ciudad,
    COUNT(r.id) as total_reservas
FROM clientes c
INNER JOIN reservas r ON c.id = r.cliente_id
GROUP BY c.id, c.nombre_completo, c.ciudad
HAVING COUNT(r.id) > 1
ORDER BY total_reservas DESC;
```

## 🎯 Datos Destacados

### Haciendas Incluidas
- Hacienda Teya (Kanasín)
- Hacienda Mucuyché (Abalá)
- Hacienda Temozón Sur (Abalá)
- Hacienda Xcanatún (Mérida)
- Hacienda Sotuta de Peón (Tecoh)
- ... y 45 más

### Municipios Representados
Mérida • Izamal • Valladolid • Umán • Motul • Progreso • Tekax • Tecoh • Abalá • Maxcanú • Acanceh • Kanasín • Ticul • Tizimín • Sotuta • Hocabá • Tixkokob • Telchaquillo • Uxmal

### Tipos de Servicios
- **Bodas** (20): Desde bodas civiles express ($980/persona) hasta Deluxe ($2,500/persona)
- **Tours** (15): Desde recorridos en bicicleta ($280/persona) hasta Premium ($850/persona)
- **Pasadías** (15): Desde día de campo ($250/persona) hasta VIP ($850/persona)

## 📝 Notas Importantes

### Convención de Nombres
- Tablas: `snake_case` (haciendas, detalles_reserva)
- Columnas: `snake_case` (nombre_completo, costo_por_persona)
- Constraints: Prefijos `fk_`, `uk_`, `idx_`

### Integridad Referencial
- **ON DELETE RESTRICT**: haciendas, clientes, servicios (no se pueden eliminar si tienen reservas)
- **ON DELETE CASCADE**: detalles_reserva (se eliminan al eliminar la reserva)
- **ON UPDATE CASCADE**: Todas las FK (actualizaciones se propagan)

### Restricciones Especiales
- ✅ Un cliente NO puede tener 2 reservas en la misma hacienda el mismo día
- ✅ Solo se permiten 3 tipos de servicio: Boda, Tour, Pasadía
- ✅ Solo se permiten 3 estados de reserva: Confirmada, Pendiente, Cancelada
- ✅ La capacidad máxima debe ser > 0
- ✅ Los precios no pueden ser negativos

## 🛡️ Seguridad

### Antes de Ejecutar en Producción

1. **Revisa los datos** - Asegúrate de que los 250 registros sean apropiados
2. **Haz backup** - Guarda una copia de tu BD actual si existe
3. **Prueba primero** - Ejecuta en un proyecto de prueba de Supabase
4. **Verifica FK** - Confirma que todas las relaciones sean correctas

## 🔧 Troubleshooting

### Error: "duplicate key value violates unique constraint"
**Solución:** Estás ejecutando el script de inserción múltiples veces. Usa `03_complete_backup.sql` con las líneas DROP descomentadas para limpiar primero.

### Error: "violates foreign key constraint"
**Solución:** Asegúrate de ejecutar `01_create_tables.sql` ANTES de `02_insert_data.sql`.

### Error: "relation already exists"
**Solución:** Las tablas ya existen. usa `DROP TABLE` o el script de backup con la sección de limpieza.

## 📧 Soporte

Este proyecto es parte de la materia **Base de Datos Avanzada** para el Sistema de Gestión de Eventos en Haciendas de Yucatán.

---

**Proyecto:** YucatanHub  
**Arquitectura:** Backend (Onion) + Frontend (Hexagonal)  
**Base de Datos:** Supabase PostgreSQL  
**Versión:** 1.0  
**Última Actualización:** 2026-01-20
