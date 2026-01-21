/**
 * Mapper: Reserva
 * Transforma entre snake_case (SQL) y camelCase (TypeScript)
 */

import type { Reserva, EstadoReserva, ReservaCompleta } from '../../core/entities';

interface ReservaRow {
    id: number;
    hacienda_id: number;
    cliente_id: number;
    fecha_evento: string;
    estado: EstadoReserva;
    created_at?: string;
    updated_at?: string;
}

interface ReservaCompletaRow extends ReservaRow {
    hacienda_nombre?: string;
    cliente_nombre?: string;
    municipio?: string;
}

export class ReservaMapper {
    static toDomain(row: ReservaRow): Reserva {
        return {
            id: row.id,
            haciendaId: row.hacienda_id,
            clienteId: row.cliente_id,
            fechaEvento: new Date(row.fecha_evento),
            estado: row.estado,
            createdAt: row.created_at ? new Date(row.created_at) : undefined,
            updatedAt: row.updated_at ? new Date(row.updated_at) : undefined,
        };
    }

    static toCompletaDomain(row: ReservaCompletaRow): ReservaCompleta {
        return {
            ...this.toDomain(row),
            haciendaNombre: row.hacienda_nombre,
            clienteNombre: row.cliente_nombre,
            municipio: row.municipio,
        };
    }

    static toDatabase(reserva: Partial<Reserva>): Partial<ReservaRow> {
        const row: Partial<ReservaRow> = {};

        if (reserva.haciendaId !== undefined) row.hacienda_id = reserva.haciendaId;
        if (reserva.clienteId !== undefined) row.cliente_id = reserva.clienteId;
        if (reserva.fechaEvento !== undefined) {
            row.fecha_evento = reserva.fechaEvento.toISOString().split('T')[0];
        }
        if (reserva.estado !== undefined) row.estado = reserva.estado;

        return row;
    }
}
