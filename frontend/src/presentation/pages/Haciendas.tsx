/**
 * Página: Haciendas
 * Catálogo de haciendas con datos reales de Supabase
 */

import { useEffect, useState } from 'react';
import { HaciendaCard } from '../components/haciendas/HaciendaCard';
import { SupabaseHaciendaRepository } from '../../adapters/repositories/SupabaseHaciendaRepository';
import type { Hacienda } from '../../core/entities';
import './Haciendas.css';

const haciendaRepo = new SupabaseHaciendaRepository();

export function Haciendas() {
    const [haciendas, setHaciendas] = useState<Hacienda[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchHaciendas() {
            try {
                setLoading(true);
                const data = await haciendaRepo.getAll();
                setHaciendas(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Error al cargar haciendas');
            } finally {
                setLoading(false);
            }
        }

        fetchHaciendas();
    }, []);

    return (
        <div className="haciendas-page">
            <div className="container">
                {/* Header */}
                <header className="page-header">
                    <h1>Haciendas de Yucatán</h1>
                    <p className="page-description">
                        Descubre más de 50 haciendas históricas, cada una con su encanto único
                    </p>
                </header>

                {/* Loading State */}
                {loading && (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Cargando haciendas...</p>
                    </div>
                )}

                {/* Error State */}
                {error && (
                    <div className="error-state">
                        <p>❌ {error}</p>
                    </div>
                )}

                {/* Grid de Haciendas */}
                {!loading && !error && (
                    <>
                        <div className="haciendas-count">
                            Encontradas: <strong>{haciendas.length}</strong> haciendas
                        </div>

                        <div className="grid grid-3 haciendas-grid">
                            {haciendas.map((hacienda) => (
                                <HaciendaCard key={hacienda.id} hacienda={hacienda} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
