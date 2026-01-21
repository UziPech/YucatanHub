Contexto Maestro: Proyecto Hacienda-Event Hub (Yucatán)
1. Visión General del Proyecto
Este proyecto es un sistema de gestión de eventos para haciendas en Yucatán, México. Permite administrar recintos, servicios (bodas, pasadías, tours) y reservas de clientes. El sistema debe cumplir con los requisitos académicos de la materia Base de Datos Avanzada.

Restricciones de Infraestructura

Backend: Puerto 3000. Arquitectura Unión (Onion).

Frontend: Puerto 3001. Arquitectura Hexagonal.

SGBDR: Supabase (PostgreSQL).

Estética: Diseño limpio (Apple-style) con "toque yucateco" (colores crema, maderas, tipografía elegante).

2. Requerimientos Obligatorios de la Actividad 2 
+2

Para que el proyecto sea aprobado, el agente de IA debe asegurar lo siguiente:

Población de Datos: Cada tabla creada DEBE contener exactamente 50 registros.
+1

Respaldo: Se debe generar un script SQL (.sql) que incluya el esquema y los datos para el respaldo final.
+1

Consultas DQL (Data Query Language): El sistema debe implementar y documentar consultas que sigan la sintaxis de la guía proporcionada:
+3

Monotablas: Uso de SELECT, WHERE, ORDER BY, funciones de agregación (COUNT, SUM, AVG), GROUP BY y HAVING .

Multitablas: Uso de INNER JOIN, LEFT/RIGHT/FULL OUTER JOIN, UNION, EXCEPT e INTERSECT .

Evidencia: Cada consulta debe mostrar la sentencia SQL y el resultado en imagen (simulado en desarrollo) .

3. Arquitectura de Datos (Entidades y Objetos)
El sistema se basa en las siguientes tablas (Clases de Dominio):

haciendas: id, nombre, municipio, capacidad_max, precio_renta.

clientes: id, nombre_completo, correo, telefono, ciudad.

servicios: id, nombre_servicio (Boda, Tour, Pasadía), descripcion, costo_por_persona.

reservas: id, hacienda_id (FK), cliente_id (FK), fecha_evento, estado (Confirmada, Pendiente, Cancelada).

detalles_reserva: id, reserva_id (FK), servicio_id (FK), cantidad_personas, subtotal.

4. Reglas de Desarrollo por Capas
Backend (Puerto 3000 - Onion Architecture)

Domain Layer: Definición de entidades puras y contratos (interfaces).

Application Layer: Lógica de casos de uso (Ej: CrearReserva, ObtenerReporteMensual).

Infrastructure Layer: Implementación de Supabase y Procedimientos Almacenados para los JOINS complejos exigidos por la tarea.
+1

Frontend (Puerto 3001 - Hexagonal Architecture)

Core (Dominio): Modelos de datos idénticos al backend y definiciones de Puertos.

Adapters (Infraestructura): Código que consume la API del backend (puerto 3000).

Presentation (UI): Componentes visuales. El scroll debe ser de "cielo a tierra" y usar modelos 3D si es posible.

5. Diccionario de Contexto Regional (Yucatán)
Para los 50 registros, usa estos datos reales:

Municipios: Mérida, Izamal, Valladolid, Umán, Motul, Progreso, Tekax.

Haciendas: Hacienda Teya, Hacienda Mucuyché, Hacienda Temozón Sur, Hacienda Misné, Hacienda Xcanatún, Hacienda Chenkú.

Instrucción para el Agente (Antigravity)

"Lee este archivo .md completamente. Tu primera tarea es generar el Script SQL de Creación (DDL) para Supabase que defina las 5 tablas mencionadas. Luego, genera un script de Inserción de 50 registros realistas por cada tabla, asegurando que las llaves foráneas coincidan correctamente. Sigue la arquitectura Onion para organizar los archivos del Backend."

Explicación Tecnológica para tu Perfil

Dominio (Domain): Como eres desarrollador, verás que aquí no hay SQL ni APIs. Solo son clases de lenguaje puro (TypeScript o Dart) que representan tus objetos de negocio. Esto es vital para que tu código sea "limpio".

Adaptadores: Son como los "enchufes". El frontend tiene un enchufe para el backend. Si cambias el backend de puerto, solo cambias el cable en el adaptador.

Procedimientos Almacenados (Stored Procedures): En lugar de hacer el JOIN en el código del servidor, lo escribes directamente en Supabase. Esto cumple con el requerimiento de "consultas complejas" de tu tarea.

## 6. Especificación del Frontend (Puerto 3001)

### Definición Técnica
- **Puerto de Ejecución**: 3001
- **Arquitectura**: Hexagonal (Ports & Adapters)
- **Objetivo Visual**: Experiencia premium que combina limpieza de Apple con calidez de Haciendas Yucatecas

### Estética y Diseño (Look & Feel)
- **Paleta de Colores**: Cremas, arena, detalles en madera (café oscuro) y azul profundo para contrastes elegantes
- **Tipografía**: 
  - Serifada para títulos (estilo colonial/clásico)
  - Sans-serif limpia para contenido (estilo moderno/Apple)
- **Componentes Clave**:
  - Efecto Scroll: Transición de "cielo a tierra" al navegar
  - Modelos 3D: Integración de modelos representativos de haciendas o elementos regionales (opcional/deseable)
  - Tarjetas (Cards): Bordes redondeados y sombras suaves para mostrar el catálogo de haciendas

### Estructura de Arquitectura Hexagonal (3 Capas)

#### A. Capa de Core (Dominio y Puertos)
- **Entities**: Definición de objetos Hacienda, Reserva, Cliente, etc.
- **Ports (Interfaces)**: Contratos que definen cómo el frontend pide datos (ej. `IHaciendaRepository` con método `getAllHaciendas()`)

#### B. Capa de Data (Adaptadores de Infraestructura)
- **API Adapters**: Clases que realizan llamadas HTTP al backend (Puerto 3000) o Supabase
- **Mappers**: Transforman JSON del backend en objetos de la capa de dominio

#### C. Capa de Presentación (UI)
- **View Models / State Management**: Control de lógica de pantalla
- **Components**: Botones, modales y tablas estilizadas para mostrar resultados de consultas DQL

### Requerimientos de la Actividad (Evidencia)
- **Pantalla de Consultas**: Sección para ejecutar y visualizar consultas monotablas y multitablas
- **Formato de Captura**: Espacio para que se vea la fecha del equipo (requisito obligatorio)
- **Visualización de Datos**: Capacidad para listar los 50 registros de cada tabla

### Casos de Uso del Frontend
1. **Explorar Haciendas**: Catálogo completo con filtros por municipio (Consulta Monotabla con LIKE)
2. **Gestión de Reservas**: Visualizar cliente-hacienda (Consulta Multitabla con INNER JOIN)
3. **Reportes de Ventas**: Sumatorias de ingresos por servicios (SUM y GROUP BY)