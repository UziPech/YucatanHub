/**
 * Entidad de Dominio: Servicio
 * Representa un servicio ofrecido en las haciendas (Boda, Tour, Pasadía)
 * Arquitectura: Onion - Capa de Dominio (sin dependencias externas)
 */

export enum TipoServicio {
    BODA = 'Boda',
    TOUR = 'Tour',
    PASADIA = 'Pasadía'
}

export class Servicio {
    constructor(
        public readonly id: number,
        public readonly nombreServicio: TipoServicio,
        public readonly descripcion: string,
        public readonly costoPorPersona: number
    ) {
        this.validate();
    }

    private validate(): void {
        if (!this.nombreServicio) {
            throw new Error('El tipo de servicio es requerido');
        }

        if (!Object.values(TipoServicio).includes(this.nombreServicio)) {
            throw new Error('El tipo de servicio debe ser: Boda, Tour o Pasadía');
        }

        if (!this.descripcion || this.descripcion.trim().length === 0) {
            throw new Error('La descripción del servicio es requerida');
        }

        if (this.costoPorPersona < 0) {
            throw new Error('El costo por persona no puede ser negativo');
        }
    }

    /**
     * Calcula el costo total para un número de personas
     */
    calcularCosto(numeroPersonas: number): number {
        if (numeroPersonas <= 0) {
            throw new Error('El número de personas debe ser mayor a 0');
        }
        return this.costoPorPersona * numeroPersonas;
    }

    /**
     * Verifica si es un servicio premium (Bodas)
     */
    esPremium(): boolean {
        return this.nombreServicio === TipoServicio.BODA;
    }

    /**
     * Obtiene el precio con descuento por grupo grande
     */
    calcularConDescuento(numeroPersonas: number): number {
        const costoBase = this.calcularCosto(numeroPersonas);

        // Descuento del 10% para grupos de 50+ personas
        if (numeroPersonas >= 50) {
            return costoBase * 0.9;
        }

        // Descuento del 5% para grupos de 30+ personas
        if (numeroPersonas >= 30) {
            return costoBase * 0.95;
        }

        return costoBase;
    }
}
