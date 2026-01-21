/**
 * Componente: HaciendaCard
 * Tarjeta limpia y profesional - Conector a Detalles
 */

import { Link } from 'react-router-dom';
import type { Hacienda } from '../../../core/entities';
import './HaciendaCard.css';

interface HaciendaCardProps {
    hacienda: Hacienda;
}

export function HaciendaCard({ hacienda }: HaciendaCardProps) {
    return (
        <div className="hacienda-card card">
            <div className="hacienda-image">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 21h18M4 18h16M6 15h12M8 12h8M10 9h4M12 3l-9 9h18l-9-9z" />
                </svg>
            </div>

            <div className="hacienda-content">
                <h3 className="hacienda-name">{hacienda.nombre}</h3>

                <div className="hacienda-info">
                    <span className="info-item">
                        <strong>Ubicación:</strong> {hacienda.municipio}
                    </span>
                    <span className="info-item">
                        <strong>Capacidad:</strong> {hacienda.capacidadMax} personas
                    </span>
                </div>

                <div className="hacienda-price">
                    <span className="price-label">Desde</span>
                    <span className="price-amount">
                        ${hacienda.precioRenta.toLocaleString('es-MX')}
                    </span>
                </div>

                <Link to={`/haciendas/${hacienda.id}`} className="btn btn-primary btn-full">
                    Ver Detalles
                </Link>
            </div>
        </div>
    );
}
