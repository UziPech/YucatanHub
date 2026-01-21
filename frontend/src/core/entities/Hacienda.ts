/**
 * Entidad de Dominio: Hacienda
 * Representa un recinto/venue de hacienda en Yucatán
 */

export interface Hacienda {
    id: number;
    nombre: string;
    municipio: string;
    capacidadMax: number;
    precioRenta: number;
    createdAt?: Date;
    updatedAt?: Date;
}

/**
 * Tipo para crear una nueva hacienda (sin ID)
 */
export type CrearHacienda = Omit<Hacienda, 'id' | 'createdAt' | 'updatedAt'>;
