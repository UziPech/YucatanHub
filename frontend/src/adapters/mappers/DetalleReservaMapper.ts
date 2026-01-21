/**
 * Mapper: DetalleReserva
 * Transforma entre snake_case (SQL) y camelCase (TypeScript)
 */

import type { DetalleReserva } from '../../core/entities';

interface DetalleReservaRow {
    id: number;
    reserva_id: number;
    servicio_id: number;
    cantidad_personas: number;
    subtotal: number;
    created_at?: string;
    updated_at?: string;
}

export class DetalleReservaMapper {
    static toDomain(row: DetalleReservaRow): DetalleReserva {
        return {
            id: row.id,
            reservaId: row.reserva_id,
            servicioId: row.servicio_id,
            cantidadPersonas: row.cantidad_personas,
            subtotal: Number(row.subtotal),
            createdAt: row.created_at ? new Date(row.created_at) : undefined,
            updatedAt: row.updated_at ? new Date(row.updated_at) : undefined,
        };
    }

    static toDatabase(detalle: Partial<DetalleReserva>): Partial<DetalleReservaRow> {
        const row: Partial<DetalleReservaRow> = {};

        if (detalle.reservaId !== undefined) row.reserva_id = detalle.reservaId;
        if (detalle.servicioId !== undefined) row.servicio_id = detalle.servicioId;
        if (detalle.cantidadPersonas !== undefined) row.cantidad_personas = detalle.cantidadPersonas;
        if (detalle.subtotal !== undefined) row.subtotal = detalle.subtotal;

        return row;
    }
}
