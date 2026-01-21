/**
 * Entidad de Dominio: Servicio
 * Representa un servicio ofrecido (Boda, Tour, Pasadía)
 */

export type TipoServicio = 'Boda' | 'Tour' | 'Pasadía';

export interface Servicio {
    id: number;
    nombreServicio: TipoServicio;
    descripcion: string;
    costoPorPersona: number;
    createdAt?: Date;
    updatedAt?: Date;
}

/**
 * Tipo para crear un nuevo servicio (sin ID)
 */
export type CrearServicio = Omit<Servicio, 'id' | 'createdAt' | 'updatedAt'>;
