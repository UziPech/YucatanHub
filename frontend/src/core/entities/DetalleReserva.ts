/**
 * Entidad de Dominio: Detalle de Reserva
 * Representa los detalles específicos de servicios en una reserva
 */

export interface DetalleReserva {
    id: number;
    reservaId: number;
    servicioId: number;
    cantidadPersonas: number;
    subtotal: number;
    createdAt?: Date;
    updatedAt?: Date;
}

/**
 * Tipo para crear un nuevo detalle de reserva (sin ID)
 */
export type CrearDetalleReserva = Omit<DetalleReserva, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * Detalle con información completa (joins)
 */
export interface DetalleReservaCompleto extends DetalleReserva {
    servicioNombre?: string;
    servicioDescripcion?: string;
}
