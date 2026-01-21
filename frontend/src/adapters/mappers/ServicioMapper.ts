/**
 * Mapper: Servicio
 * Transforma entre snake_case (SQL) y camelCase (TypeScript)
 */

import type { Servicio, TipoServicio } from '../../core/entities';

interface ServicioRow {
    id: number;
    nombre_servicio: TipoServicio;
    descripcion: string;
    costo_por_persona: number;
    created_at?: string;
    updated_at?: string;
}

export class ServicioMapper {
    static toDomain(row: ServicioRow): Servicio {
        return {
            id: row.id,
            nombreServicio: row.nombre_servicio,
            descripcion: row.descripcion,
            costoPorPersona: Number(row.costo_por_persona),
            createdAt: row.created_at ? new Date(row.created_at) : undefined,
            updatedAt: row.updated_at ? new Date(row.updated_at) : undefined,
        };
    }

    static toDatabase(servicio: Partial<Servicio>): Partial<ServicioRow> {
        const row: Partial<ServicioRow> = {};

        if (servicio.nombreServicio !== undefined) row.nombre_servicio = servicio.nombreServicio;
        if (servicio.descripcion !== undefined) row.descripcion = servicio.descripcion;
        if (servicio.costoPorPersona !== undefined) row.costo_por_persona = servicio.costoPorPersona;

        return row;
    }
}
