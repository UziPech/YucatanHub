/**
 * Mapper: Hacienda
 * Transforma entre snake_case (SQL) y camelCase (TypeScript)
 */

import type { Hacienda } from '../../core/entities';

/**
 * Tipo que representa una fila de la base de datos
 */
interface HaciendaRow {
    id: number;
    nombre: string;
    municipio: string;
    capacidad_max: number;
    precio_renta: number;
    created_at?: string;
    updated_at?: string;
}

export class HaciendaMapper {
    /**
     * Convierte de SQL (snake_case) a TypeScript (camelCase)
     */
    static toDomain(row: HaciendaRow): Hacienda {
        return {
            id: row.id,
            nombre: row.nombre,
            municipio: row.municipio,
            capacidadMax: row.capacidad_max,
            precioRenta: Number(row.precio_renta),
            createdAt: row.created_at ? new Date(row.created_at) : undefined,
            updatedAt: row.updated_at ? new Date(row.updated_at) : undefined,
        };
    }

    /**
     * Convierte de TypeScript (camelCase) a SQL (snake_case)
     */
    static toDatabase(hacienda: Partial<Hacienda>): Partial<HaciendaRow> {
        const row: Partial<HaciendaRow> = {};

        if (hacienda.nombre !== undefined) row.nombre = hacienda.nombre;
        if (hacienda.municipio !== undefined) row.municipio = hacienda.municipio;
        if (hacienda.capacidadMax !== undefined) row.capacidad_max = hacienda.capacidadMax;
        if (hacienda.precioRenta !== undefined) row.precio_renta = hacienda.precioRenta;

        return row;
    }
}
