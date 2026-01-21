# Cómo Usar los Repositorios

## Ejemplo: Obtener Haciendas

```typescript
import { SupabaseHaciendaRepository } from './adapters/repositories/SupabaseHaciendaRepository';

// Crear instancia del repositorio
const haciendaRepo = new SupabaseHaciendaRepository();

// Obtener todas las haciendas
const haciendas = await haciendaRepo.getAll();

// Obtener por municipio
const haciendas Merida = await haciendaRepo.getByMunicipio('Mérida');

// Obtener por ID
const hacienda = await haciendaRepo.getById(1);
```

## Datos Disponibles

El proyecto YucatanHub en Supabase contiene:
- ✅ 50 Haciendas
- ✅ 50 Clientes
- ✅ 50 Servicios
- ✅ 50 Reservas
- ✅ 50 Detalles de Reserva

## Próximos Pasos

Para completar FASE 3, crear los repositorios restantes:
- `SupabaseClienteRepository.ts`
- `SupabaseServicioRepository.ts`
- `SupabaseReservaRepository.ts`

Todos seguirán el mismo patrón que `SupabaseHaciendaRepository.ts`.
