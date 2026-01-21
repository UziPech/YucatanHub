/**
 * Página: Consultas DQL
 * Consultas SQL para evidencia académica - Sin emojis, diseño limpio
 */

import { useState } from 'react';
import { supabase } from '../../adapters/config/supabase';
import './Consultas.css';

interface QueryResult {
    columns: string[];
    rows: any[];
}

const CONSULTAS_PREDEFINIDAS = [
    {
        id: 1,
        nombre: 'Consulta 1: Monotabla - Todas las Haciendas',
        descripcion: 'SELECT básico ordenado por capacidad',
        sql: `SELECT id, nombre, municipio, capacidad_max, precio_renta FROM haciendas ORDER BY capacidad_max DESC LIMIT 10;`,
    },
    {
        id: 2,
        nombre: 'Consulta 2: Monotabla - Haciendas por Ubicación',
        descripcion: 'Filtrar haciendas en Mérida',
        sql: `SELECT nombre, capacidad_max, precio_renta FROM haciendas WHERE municipio = 'Mérida' ORDER BY precio_renta;`,
    },
    {
        id: 3,
        nombre: 'Consulta 3: Monotabla - Servicios de Boda',
        descripcion: 'Listar servicios tipo Boda ordenados por precio',
        sql: `SELECT id, descripcion, costo_por_persona FROM servicios WHERE nombre_servicio = 'Boda' ORDER BY costo_por_persona DESC LIMIT 10;`,
    },
    {
        id: 4,
        nombre: 'Consulta 4: JOIN - Reservas con Haciendas',
        descripcion: 'INNER JOIN de 2 tablas',
        sql: `SELECT r.id, r.fecha_evento, r.estado, h.nombre AS hacienda, h.municipio FROM reservas r INNER JOIN haciendas h ON r.hacienda_id = h.id LIMIT 15;`,
    },
    {
        id: 5,
        nombre: 'Consulta 5: JOIN - Reservas con Clientes y Haciendas',
        descripcion: 'INNER JOIN de 3 tablas',
        sql: `SELECT r.id, r.fecha_evento, c.nombre_completo AS cliente, h.nombre AS hacienda FROM reservas r INNER JOIN clientes c ON r.cliente_id = c.id INNER JOIN haciendas h ON r.hacienda_id = h.id LIMIT 15;`,
    },
    {
        id: 6,
        nombre: 'Consulta 6: JOIN - Detalles con Servicios',
        descripcion: 'INNER JOIN detalles y servicios',
        sql: `SELECT dr.id, dr.cantidad_personas, dr.subtotal, s.nombre_servicio, s.descripcion FROM detalles_reserva dr INNER JOIN servicios s ON dr.servicio_id = s.id LIMIT 15;`,
    },
];

export function Consultas() {
    const [selectedQuery, setSelectedQuery] = useState<number | null>(null);
    const [result, setResult] = useState<QueryResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [executedAt, setExecutedAt] = useState<Date | null>(null);

    const executeQuery = async (queryIndex: number) => {
        const query = CONSULTAS_PREDEFINIDAS[queryIndex];
        setSelectedQuery(queryIndex);
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            let data: any[] = [];

            switch (query.id) {
                case 1: {
                    const response = await supabase
                        .from('haciendas')
                        .select('id, nombre, municipio, capacidad_max, precio_renta')
                        .order('capacidad_max', { ascending: false })
                        .limit(10);
                    if (response.error) throw response.error;
                    data = response.data || [];
                    break;
                }
                case 2: {
                    const response = await supabase
                        .from('haciendas')
                        .select('nombre, capacidad_max, precio_renta')
                        .eq('municipio', 'Mérida')
                        .order('precio_renta');
                    if (response.error) throw response.error;
                    data = response.data || [];
                    break;
                }
                case 3: {
                    const response = await supabase
                        .from('servicios')
                        .select('id, descripcion, costo_por_persona')
                        .eq('nombre_servicio', 'Boda')
                        .order('costo_por_persona', { ascending: false })
                        .limit(10);
                    if (response.error) throw response.error;
                    data = response.data || [];
                    break;
                }
                case 4: {
                    const response = await supabase
                        .from('reservas')
                        .select('id, fecha_evento, estado, haciendas!inner(nombre, municipio)')
                        .limit(15);
                    if (response.error) throw response.error;
                    // Aplanar los datos del JOIN
                    data = (response.data || []).map((row: any) => ({
                        id: row.id,
                        fecha_evento: row.fecha_evento,
                        estado: row.estado,
                        hacienda: row.haciendas?.nombre || 'N/A',
                        municipio: row.haciendas?.municipio || 'N/A',
                    }));
                    break;
                }
                case 5: {
                    const response = await supabase
                        .from('reservas')
                        .select('id, fecha_evento, clientes!inner(nombre_completo), haciendas!inner(nombre)')
                        .limit(15);
                    if (response.error) throw response.error;
                    // Aplanar los datos del JOIN
                    data = (response.data || []).map((row: any) => ({
                        id: row.id,
                        fecha_evento: row.fecha_evento,
                        cliente: row.clientes?.nombre_completo || 'N/A',
                        hacienda: row.haciendas?.nombre || 'N/A',
                    }));
                    break;
                }
                case 6: {
                    const response = await supabase
                        .from('detalles_reserva')
                        .select('id, cantidad_personas, subtotal, servicios!inner(nombre_servicio, descripcion)')
                        .limit(15);
                    if (response.error) throw response.error;
                    // Aplanar los datos del JOIN
                    data = (response.data || []).map((row: any) => ({
                        id: row.id,
                        cantidad_personas: row.cantidad_personas,
                        subtotal: row.subtotal,
                        nombre_servicio: row.servicios?.nombre_servicio || 'N/A',
                        descripcion: row.servicios?.descripcion || 'N/A',
                    }));
                    break;
                }
            }

            const columns = data.length > 0 ? Object.keys(data[0]) : [];

            setResult({
                columns,
                rows: data,
            });
            setExecutedAt(new Date());
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al ejecutar consulta');
            console.error('Error en consulta:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="consultas-page">
            <div className="container">
                <header className="page-header">
                    <h1>Consultas DQL</h1>
                    <p className="page-description">
                        Base de Datos Avanzada - Consultas SQL con JOINs
                    </p>
                </header>

                <div className="consultas-grid">
                    <div className="consultas-list">
                        <h2>Consultas Disponibles</h2>
                        {CONSULTAS_PREDEFINIDAS.map((consulta, index) => (
                            <div
                                key={consulta.id}
                                className={`consulta-card ${selectedQuery === index ? 'active' : ''}`}
                                onClick={() => executeQuery(index)}
                            >
                                <h3>{consulta.nombre}</h3>
                                <p>{consulta.descripcion}</p>
                                <pre className="sql-code">{consulta.sql}</pre>
                            </div>
                        ))}
                    </div>

                    <div className="resultados-panel">
                        <h2>Resultados</h2>

                        {!result && !loading && !error && (
                            <div className="empty-state">
                                <p>Selecciona una consulta para ver los resultados</p>
                            </div>
                        )}

                        {loading && (
                            <div className="loading-state">
                                <div className="spinner"></div>
                                <p>Ejecutando consulta...</p>
                            </div>
                        )}

                        {error && (
                            <div className="error-state">
                                <p>Error: {error}</p>
                            </div>
                        )}

                        {result && (
                            <>
                                {executedAt && (
                                    <div className="timestamp">
                                        <strong>Fecha de ejecución:</strong> {executedAt.toLocaleString('es-MX', {
                                            year: 'numeric',
                                            month: '2-digit',
                                            day: '2-digit',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                            second: '2-digit',
                                        })}
                                    </div>
                                )}

                                <div className="table-wrapper">
                                    <table className="result-table">
                                        <thead>
                                            <tr>
                                                {result.columns.map((col) => (
                                                    <th key={col}>{col}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {result.rows.map((row, idx) => (
                                                <tr key={idx}>
                                                    {result.columns.map((col) => (
                                                        <td key={col}>{String(row[col] ?? '-')}</td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                <div className="result-count">
                                    Registros encontrados: <strong>{result.rows.length}</strong>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
