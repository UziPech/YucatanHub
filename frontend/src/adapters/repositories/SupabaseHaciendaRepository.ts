/**
 * Repositorio: SupabaseHaciendaRepository
 * Implementación concreta de IHaciendaRepository usando Supabase
 */

import { supabase } from '../config/supabase';
import { HaciendaMapper } from '../mappers/HaciendaMapper';
import type { IHaciendaRepository } from '../../core/ports';
import type { Hacienda, CrearHacienda } from '../../core/entities';

export class SupabaseHaciendaRepository implements IHaciendaRepository {
    private readonly tableName = 'haciendas';

    async getAll(): Promise<Hacienda[]> {
        const { data, error } = await supabase
            .from(this.tableName)
            .select('*')
            .order('nombre', { ascending: true });

        if (error) throw new Error(`Error al obtener haciendas: ${error.message}`);
        if (!data) return [];

        return data.map(HaciendaMapper.toDomain);
    }

    async getById(id: number): Promise<Hacienda | null> {
        const { data, error } = await supabase
            .from(this.tableName)
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            if (error.code === 'PGRST116') return null; // No encontrado
            throw new Error(`Error al obtener hacienda: ${error.message}`);
        }

        return data ? HaciendaMapper.toDomain(data) : null;
    }

    async getByMunicipio(municipio: string): Promise<Hacienda[]> {
        const { data, error } = await supabase
            .from(this.tableName)
            .select('*')
            .ilike('municipio', `%${municipio}%`)
            .order('nombre', { ascending: true });

        if (error) throw new Error(`Error al buscar haciendas: ${error.message}`);
        if (!data) return [];

        return data.map(HaciendaMapper.toDomain);
    }

    async create(hacienda: CrearHacienda): Promise<Hacienda> {
        const row = HaciendaMapper.toDatabase(hacienda);

        const { data, error } = await supabase
            .from(this.tableName)
            .insert(row)
            .select()
            .single();

        if (error) throw new Error(`Error al crear hacienda: ${error.message}`);
        if (!data) throw new Error('No se pudo crear la hacienda');

        return HaciendaMapper.toDomain(data);
    }

    async update(id: number, hacienda: Partial<Hacienda>): Promise<Hacienda> {
        const row = HaciendaMapper.toDatabase(hacienda);

        const { data, error } = await supabase
            .from(this.tableName)
            .update(row)
            .eq('id', id)
            .select()
            .single();

        if (error) throw new Error(`Error al actualizar hacienda: ${error.message}`);
        if (!data) throw new Error('Hacienda no encontrada');

        return HaciendaMapper.toDomain(data);
    }

    async delete(id: number): Promise<boolean> {
        const { error } = await supabase
            .from(this.tableName)
            .delete()
            .eq('id', id);

        if (error) throw new Error(`Error al eliminar hacienda: ${error.message}`);

        return true;
    }
}
