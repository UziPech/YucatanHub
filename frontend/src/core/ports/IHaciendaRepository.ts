/**
 * Puerto: IHaciendaRepository
 * Define el contrato para interactuar con haciendas
 * (Implementación en la capa de Adapters)
 */

import type { Hacienda, CrearHacienda } from '../entities/Hacienda';

export interface IHaciendaRepository {
    /**
     * Obtiene todas las haciendas
     */
    getAll(): Promise<Hacienda[]>;

    /**
     * Obtiene una hacienda por ID
     */
    getById(id: number): Promise<Hacienda | null>;

    /**
     * Obtiene haciendas por municipio
     */
    getByMunicipio(municipio: string): Promise<Hacienda[]>;

    /**
     * Crea una nueva hacienda
     */
    create(hacienda: CrearHacienda): Promise<Hacienda>;

    /**
     * Actualiza una hacienda existente
     */
    update(id: number, hacienda: Partial<Hacienda>): Promise<Hacienda>;

    /**
     * Elimina una hacienda
     */
    delete(id: number): Promise<boolean>;
}
