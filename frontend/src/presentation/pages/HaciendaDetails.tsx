/**
 * Página: Detalles de Hacienda
 * Muestra información completa de una hacienda específica
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../../adapters/config/supabase';
import type { Hacienda } from '../../core/entities';
import './HaciendaDetails.css';

// Extendemos la interfaz Hacienda para incluir campos opcionales que vienen de la BD
interface ExtendedHacienda extends Hacienda {
    descripcion?: string;
    tamanoJardines?: number;
    tieneCapilla?: boolean;
    habitaciones?: number;
}

export function HaciendaDetails() {
    const { id } = useParams<{ id: string }>();
    const [hacienda, setHacienda] = useState<ExtendedHacienda | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (id) {
            loadHacienda(id);
        }
    }, [id]);

    const loadHacienda = async (haciendaId: string) => {
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('haciendas')
                .select('*')
                .eq('id', haciendaId)
                .single();

            if (error) throw error;

            // Mapeo básico
            const mappedHacienda: ExtendedHacienda = {
                id: data.id,
                nombre: data.nombre,
                municipio: data.municipio,
                capacidadMax: data.capacidad_max,
                precioRenta: data.precio_renta,
                descripcion: data.descripcion || 'Una hermosa hacienda histórica para tu evento.',
                tamanoJardines: data.tamano_jardines || 0,
                tieneCapilla: data.tiene_capilla || false,
                habitaciones: data.habitaciones || 0
            };

            setHacienda(mappedHacienda);
        } catch (err) {
            setError('No se pudo cargar la información de la hacienda');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="details-page loading-center">
            <div className="spinner"></div>
        </div>
    );

    if (error || !hacienda) return (
        <div className="details-page error-center">
            <h2>Hacienda no encontrada</h2>
            <Link to="/haciendas" className="btn btn-secondary">Volver al listado</Link>
        </div>
    );

    return (
        <div className="details-page">
            {/* Hero Image */}
            <div className="details-hero">
                <div className="overlay"></div>
                <div className="container hero-content">
                    <h1>{hacienda.nombre}</h1>
                    <p className="location">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                        </svg>
                        {hacienda.municipio}, Yucatán
                    </p>
                </div>
            </div>

            <div className="container details-content">
                <div className="main-info">
                    <div className="info-card overview">
                        <h2>Sobre la Hacienda</h2>
                        <p className="description">
                            {hacienda.descripcion}
                        </p>

                        <div className="stats-grid">
                            <div className="stat-item">
                                <span className="label">Capacidad</span>
                                <span className="value">{hacienda.capacidadMax} personas</span>
                            </div>
                            <div className="stat-item">
                                <span className="label">Habitaciones</span>
                                <span className="value">{hacienda.habitaciones || 'N/A'}</span>
                            </div>
                            <div className="stat-item">
                                <span className="label">Jardines</span>
                                <span className="value">{hacienda.tamanoJardines ? `${hacienda.tamanoJardines} m²` : 'Amplios'}</span>
                            </div>
                            <div className="stat-item">
                                <span className="label">Capilla</span>
                                <span className="value">{hacienda.tieneCapilla ? 'Sí' : 'No'}</span>
                            </div>
                        </div>
                    </div>

                    <div className="action-sidebar">
                        <div className="booking-card">
                            <h3>Reserva tu Fecha</h3>
                            <div className="price-tag">
                                <span className="label">Precio Renta</span>
                                <span className="amount">${hacienda.precioRenta.toLocaleString('es-MX')}</span>
                            </div>

                            <ul className="benefits-list">
                                <li>✓ Uso exclusivo de instalaciones</li>
                                <li>✓ Estacionamiento privado</li>
                                <li>✓ Seguridad 24/7</li>
                                <li>✓ Soporte para proveedores</li>
                            </ul>

                            <Link to="/reservas" className="btn btn-primary btn-full">
                                Solicitar Reserva
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
