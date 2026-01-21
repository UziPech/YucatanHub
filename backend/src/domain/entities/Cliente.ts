/**
 * Entidad de Dominio: Cliente
 * Representa un cliente del sistema de gestión de eventos
 * Arquitectura: Onion - Capa de Dominio (sin dependencias externas)
 */

export class Cliente {
    constructor(
        public readonly id: number,
        public readonly nombreCompleto: string,
        public readonly correo: string,
        public readonly telefono: string,
        public readonly ciudad: string
    ) {
        this.validate();
    }

    private validate(): void {
        if (!this.nombreCompleto || this.nombreCompleto.trim().length === 0) {
            throw new Error('El nombre completo es requerido');
        }

        if (!this.correo || !this.isValidEmail(this.correo)) {
            throw new Error('El correo electrónico no es válido');
        }

        if (!this.telefono || this.telefono.trim().length === 0) {
            throw new Error('El teléfono es requerido');
        }

        if (!this.ciudad || this.ciudad.trim().length === 0) {
            throw new Error('La ciudad es requerida');
        }
    }

    private isValidEmail(email: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Obtiene el primer nombre del cliente
     */
    getPrimerNombre(): string {
        return this.nombreCompleto.split(' ')[0];
    }

    /**
     * Verifica si el cliente es local (de Yucatán)
     */
    esClienteLocal(): boolean {
        const ciudadesYucatan = [
            'Mérida', 'Izamal', 'Valladolid', 'Umán',
            'Motul', 'Progreso', 'Tekax', 'Tizimín',
            'Kanasín', 'Ticul'
        ];
        return ciudadesYucatan.some(ciudad =>
            this.ciudad.toLowerCase().includes(ciudad.toLowerCase())
        );
    }
}
