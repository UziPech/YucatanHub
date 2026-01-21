/**
 * Entidad de Dominio: Reserva
 * Representa una reserva de hacienda para un evento
 */

export type EstadoReserva = 'Confirmada' | 'Pendiente' | 'Cancelada';

export interface Reserva {
    id: number;
    haciendaId: number;
    clienteId: number;
    fechaEvento: Date;
    estado: EstadoReserva;
    createdAt?: Date;
    updatedAt?: Date;
}

/**
 * Tipo para crear una nueva reserva (sin ID)
 */
export type CrearReserva = Omit<Reserva, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * Reserva con información completa (joins)
 */
export interface ReservaCompleta extends Reserva {
    haciendaNombre?: string;
    clienteNombre?: string;
    municipio?: string;
}
