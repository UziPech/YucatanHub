/**
 * Puerto: IReservaRepository
 * Define el contrato para interactuar con reservas y detalles
 */

import type {
    Reserva,
    CrearReserva,
    ReservaCompleta,
    EstadoReserva
} from '../entities/Reserva';
import type { DetalleReserva, CrearDetalleReserva } from '../entities/DetalleReserva';

export interface IReservaRepository {
    // ===== RESERVAS =====

    /**
     * Obtiene todas las reservas
     */
    getAll(): Promise<Reserva[]>;

    /**
     * Obtiene todas las reservas con información completa (JOIN)
     */
    getAllCompletas(): Promise<ReservaCompleta[]>;

    /**
     * Obtiene una reserva por ID
     */
    getById(id: number): Promise<Reserva | null>;

    /**
     * Obtiene reservas por estado
     */
    getByEstado(estado: EstadoReserva): Promise<Reserva[]>;

    /**
     * Obtiene reservas de un cliente
     */
    getByCliente(clienteId: number): Promise<ReservaCompleta[]>;

    /**
     * Obtiene reservas de una hacienda
     */
    getByHacienda(haciendaId: number): Promise<ReservaCompleta[]>;

    /**
     * Crea una nueva reserva
     */
    create(reserva: CrearReserva): Promise<Reserva>;

    /**
     * Actualiza una reserva existente
     */
    update(id: number, reserva: Partial<Reserva>): Promise<Reserva>;

    /**
     * Elimina una reserva
     */
    delete(id: number): Promise<boolean>;

    // ===== DETALLES DE RESERVA =====

    /**
     * Obtiene detalles de una reserva
     */
    getDetallesByReserva(reservaId: number): Promise<DetalleReserva[]>;

    /**
     * Crea un detalle de reserva
     */
    createDetalle(detalle: CrearDetalleReserva): Promise<DetalleReserva>;

    /**
     * Elimina un detalle de reserva
     */
    deleteDetalle(id: number): Promise<boolean>;
}
