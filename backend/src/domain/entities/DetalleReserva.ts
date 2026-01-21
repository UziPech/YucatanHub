/**
 * Entidad de Dominio: Detalle de Reserva
 * Representa los detalles específicos de servicios en una reserva
 * Arquitectura: Onion - Capa de Dominio (sin dependencias externas)
 */

export class DetalleReserva {
    constructor(
        public readonly id: number,
        public readonly reservaId: number,
        public readonly servicioId: number,
        public readonly cantidadPersonas: number,
        public readonly subtotal: number
    ) {
        this.validate();
    }

    private validate(): void {
        if (!this.reservaId || this.reservaId <= 0) {
            throw new Error('El ID de la reserva es requerido');
        }

        if (!this.servicioId || this.servicioId <= 0) {
            throw new Error('El ID del servicio es requerido');
        }

        if (this.cantidadPersonas <= 0) {
            throw new Error('La cantidad de personas debe ser mayor a 0');
        }

        if (this.subtotal < 0) {
            throw new Error('El subtotal no puede ser negativo');
        }
    }

    /**
     * Calcula el costo por persona
     */
    calcularCostoPorPersona(): number {
        return this.subtotal / this.cantidadPersonas;
    }

    /**
     * Verifica si es un grupo grande (50+ personas)
     */
    esGrupoGrande(): boolean {
        return this.cantidadPersonas >= 50;
    }

    /**
     * Calcula el IVA (16% en México)
     */
    calcularIVA(): number {
        return this.subtotal * 0.16;
    }

    /**
     * Calcula el total con IVA
     */
    calcularTotalConIVA(): number {
        return this.subtotal + this.calcularIVA();
    }

    /**
     * Actualiza la cantidad de personas y recalcula el subtotal
     */
    actualizarCantidad(
        nuevaCantidad: number,
        costoPorPersona: number
    ): DetalleReserva {
        const nuevoSubtotal = nuevaCantidad * costoPorPersona;

        return new DetalleReserva(
            this.id,
            this.reservaId,
            this.servicioId,
            nuevaCantidad,
            nuevoSubtotal
        );
    }
}
