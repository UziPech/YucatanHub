/**
 * Puerto: IClienteRepository
 * Define el contrato para interactuar con clientes
 */

import type { Cliente, CrearCliente } from '../entities/Cliente';

export interface IClienteRepository {
    /**
     * Obtiene todos los clientes
     */
    getAll(): Promise<Cliente[]>;

    /**
     * Obtiene un cliente por ID
     */
    getById(id: number): Promise<Cliente | null>;

    /**
     * Obtiene clientes por ciudad
     */
    getByCiudad(ciudad: string): Promise<Cliente[]>;

    /**
     * Busca un cliente por correo
     */
    getByCorreo(correo: string): Promise<Cliente | null>;

    /**
     * Crea un nuevo cliente
     */
    create(cliente: CrearCliente): Promise<Cliente>;

    /**
     * Actualiza un cliente existente
     */
    update(id: number, cliente: Partial<Cliente>): Promise<Cliente>;

    /**
     * Elimina un cliente
     */
    delete(id: number): Promise<boolean>;
}
