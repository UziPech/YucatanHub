/**
 * Puerto: IServicioRepository
 * Define el contrato para interactuar con servicios
 */

import type { Servicio, TipoServicio, CrearServicio } from '../entities/Servicio';

export interface IServicioRepository {
    /**
     * Obtiene todos los servicios
     */
    getAll(): Promise<Servicio[]>;

    /**
     * Obtiene un servicio por ID
     */
    getById(id: number): Promise<Servicio | null>;

    /**
     * Obtiene servicios por tipo (Boda, Tour, Pasadía)
     */
    getByTipo(tipo: TipoServicio): Promise<Servicio[]>;

    /**
     * Crea un nuevo servicio
     */
    create(servicio: CrearServicio): Promise<Servicio>;

    /**
     * Actualiza un servicio existente
     */
    update(id: number, servicio: Partial<Servicio>): Promise<Servicio>;

    /**
     * Elimina un servicio
     */
    delete(id: number): Promise<boolean>;
}
