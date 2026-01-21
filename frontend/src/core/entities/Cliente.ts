/**
 * Entidad de Dominio: Cliente
 * Representa un cliente del sistema
 */

export interface Cliente {
    id: number;
    nombreCompleto: string;
    correo: string;
    telefono: string;
    ciudad: string;
    createdAt?: Date;
    updatedAt?: Date;
}

/**
 * Tipo para crear un nuevo cliente (sin ID)
 */
export type CrearCliente = Omit<Cliente, 'id' | 'createdAt' | 'updatedAt'>;
