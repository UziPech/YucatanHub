/**
 * Mapper: Cliente
 * Transforma entre snake_case (SQL) y camelCase (TypeScript)
 */

import type { Cliente } from '../../core/entities';

interface ClienteRow {
    id: number;
    nombre_completo: string;
    correo: string;
    telefono: string;
    ciudad: string;
    created_at?: string;
    updated_at?: string;
}

export class ClienteMapper {
    static toDomain(row: ClienteRow): Cliente {
        return {
            id: row.id,
            nombreCompleto: row.nombre_completo,
            correo: row.correo,
            telefono: row.telefono,
            ciudad: row.ciudad,
            createdAt: row.created_at ? new Date(row.created_at) : undefined,
            updatedAt: row.updated_at ? new Date(row.updated_at) : undefined,
        };
    }

    static toDatabase(cliente: Partial<Cliente>): Partial<ClienteRow> {
        const row: Partial<ClienteRow> = {};

        if (cliente.nombreCompleto !== undefined) row.nombre_completo = cliente.nombreCompleto;
        if (cliente.correo !== undefined) row.correo = cliente.correo;
        if (cliente.telefono !== undefined) row.telefono = cliente.telefono;
        if (cliente.ciudad !== undefined) row.ciudad = cliente.ciudad;

        return row;
    }
}
