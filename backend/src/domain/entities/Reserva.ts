/**
 * Entidad de Dominio: Reserva
 * Representa una reserva de hacienda para un evento
 * Arquitectura: Onion - Capa de Dominio (sin dependencias externas)
 */

export enum EstadoReserva {
    CONFIRMADA = 'Confirmada',
    PENDIENTE = 'Pendiente',
    CANCELADA = 'Cancelada'
}

export class Reserva {
    constructor(
        public readonly id: number,
        public readonly haciendaId: number,
        public readonly clienteId: number,
        public readonly fechaEvento: Date,
        public readonly estado: EstadoReserva
    ) {
        this.validate();
    }

    private validate(): void {
        if (!this.haciendaId || this.haciendaId <= 0) {
            throw new Error('El ID de la hacienda es requerido');
        }

        if (!this.clienteId || this.clienteId <= 0) {
            throw new Error('El ID del cliente es requerido');
        }

        if (!this.fechaEvento) {
            throw new Error('La fecha del evento es requerida');
        }

        if (!Object.values(EstadoReserva).includes(this.estado)) {
            throw new Error('El estado debe ser: Confirmada, Pendiente o Cancelada');
        }

        // Validar que la fecha del evento sea futura (al menos 1 día de anticipación)
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        const fechaEventoSinHora = new Date(this.fechaEvento);
        fechaEventoSinHora.setHours(0, 0, 0, 0);

        if (fechaEventoSinHora < hoy && this.estado !== EstadoReserva.CANCELADA) {
            throw new Error('La fecha del evento debe ser futura');
        }
    }

    /**
     * Verifica si la reserva está activa
     */
    estaActiva(): boolean {
        return this.estado === EstadoReserva.CONFIRMADA ||
            this.estado === EstadoReserva.PENDIENTE;
    }

    /**
     * Verifica si la reserva puede ser cancelada
     */
    puedeCancelarse(): boolean {
        const hoy = new Date();
        const diasAnticipacion = Math.floor(
            (this.fechaEvento.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24)
        );

        // Solo se puede cancelar si faltan más de 7 días
        return this.estaActiva() && diasAnticipacion >= 7;
    }

    /**
     * Verifica si la reserva está próxima (dentro de 30 días)
     */
    esProxima(): boolean {
        const hoy = new Date();
        const diasRestantes = Math.floor(
            (this.fechaEvento.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24)
        );

        return diasRestantes >= 0 && diasRestantes <= 30;
    }

    /**
     * Cambia el estado de la reserva
     */
    cambiarEstado(nuevoEstado: EstadoReserva): Reserva {
        return new Reserva(
            this.id,
            this.haciendaId,
            this.clienteId,
            this.fechaEvento,
            nuevoEstado
        );
    }
}
