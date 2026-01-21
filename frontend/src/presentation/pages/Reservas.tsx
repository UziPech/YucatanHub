/**
 * Página: Reservas
 * Gestión completa de reservas - Crear y listar
 */

import { useState, useEffect } from 'react';
import { supabase } from '../../adapters/config/supabase';
import './Reservas.css';

interface Hacienda {
    id: number;
    nombre: string;
    municipio: string;
    precio_renta: number;
}

interface Cliente {
    id: number;
    nombre_completo: string;
    correo: string;
    telefono: string;
}

interface Reserva {
    id: number;
    fecha_evento: string;
    numero_invitados: number;
    estado: string;
    haciendas: { nombre: string; municipio: string };
    clientes: { nombre_completo: string; correo: string };
}

export function Reservas() {
    const [activeTab, setActiveTab] = useState<'crear' | 'listar'>('crear');
    const [haciendas, setHaciendas] = useState<Hacienda[]>([]);
    const [clientes, setClientes] = useState<Cliente[]>([]);
    const [reservas, setReservas] = useState<Reserva[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    // Form state
    const [formData, setFormData] = useState({
        haciendaId: '',
        clienteId: '',
        fechaEvento: '',
        numeroInvitados: '',
    });

    useEffect(() => {
        loadHaciendas();
        loadClientes();
        loadReservas();
    }, []);

    const loadHaciendas = async () => {
        const { data, error } = await supabase
            .from('haciendas')
            .select('id, nombre, municipio, precio_renta')
            .order('nombre');

        if (!error && data) {
            setHaciendas(data);
        }
    };

    const loadClientes = async () => {
        const { data, error } = await supabase
            .from('clientes')
            .select('id, nombre_completo, correo, telefono')
            .order('nombre_completo');

        if (!error && data) {
            setClientes(data);
        }
    };

    const loadReservas = async () => {
        const { data, error } = await supabase
            .from('reservas')
            .select(`
        id,
        fecha_evento,
        numero_invitados,
        estado,
        haciendas!inner(nombre, municipio),
        clientes!inner(nombre_completo, correo)
      `)
            .order('fecha_evento', { ascending: false });

        if (!error && data) {
            setReservas(data as any);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            // Validaciones
            if (!formData.haciendaId || !formData.clienteId || !formData.fechaEvento || !formData.numeroInvitados) {
                throw new Error('Todos los campos son obligatorios');
            }

            const numeroInvitados = parseInt(formData.numeroInvitados);
            if (numeroInvitados <= 0) {
                throw new Error('El número de invitados debe ser mayor a 0');
            }

            // Crear reserva
            const { error } = await supabase
                .from('reservas')
                .insert({
                    hacienda_id: parseInt(formData.haciendaId),
                    cliente_id: parseInt(formData.clienteId),
                    fecha_evento: formData.fechaEvento,
                    numero_invitados: numeroInvitados,
                    estado: 'Pendiente',
                })
                .select();

            if (error) throw error;

            setSuccess('Reserva creada exitosamente');
            setFormData({
                haciendaId: '',
                clienteId: '',
                fechaEvento: '',
                numeroInvitados: '',
            });

            // Recargar reservas
            await loadReservas();

            // Cambiar a pestaña de lista
            setTimeout(() => {
                setActiveTab('listar');
            }, 1500);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al crear reserva');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="reservas-page">
            <div className="container">
                <header className="page-header">
                    <h1>Gestión de Reservas</h1>
                    <p className="page-description">
                        Crea nuevas reservas y administra las existentes
                    </p>
                </header>

                {/* Tabs */}
                <div className="tabs">
                    <button
                        className={`tab-button ${activeTab === 'crear' ? 'active' : ''}`}
                        onClick={() => setActiveTab('crear')}
                    >
                        Crear Reserva
                    </button>
                    <button
                        className={`tab-button ${activeTab === 'listar' ? 'active' : ''}`}
                        onClick={() => setActiveTab('listar')}
                    >
                        Ver Reservas ({reservas.length})
                    </button>
                </div>

                {/* Contenido de Tabs */}
                <div className="tab-content">
                    {activeTab === 'crear' && (
                        <div className="form-container">
                            <h2>Nueva Reserva</h2>

                            {error && (
                                <div className="alert alert-error">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="alert alert-success">
                                    {success}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="reserva-form">
                                <div className="form-group">
                                    <label htmlFor="haciendaId">Hacienda</label>
                                    <select
                                        id="haciendaId"
                                        name="haciendaId"
                                        value={formData.haciendaId}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="">Selecciona una hacienda</option>
                                        {haciendas.map(h => (
                                            <option key={h.id} value={h.id}>
                                                {h.nombre} - {h.municipio} (${h.precio_renta.toLocaleString()})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="clienteId">Cliente</label>
                                    <select
                                        id="clienteId"
                                        name="clienteId"
                                        value={formData.clienteId}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="">Selecciona un cliente</option>
                                        {clientes.map(c => (
                                            <option key={c.id} value={c.id}>
                                                {c.nombre_completo} - {c.correo}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="fechaEvento">Fecha del Evento</label>
                                        <input
                                            type="date"
                                            id="fechaEvento"
                                            name="fechaEvento"
                                            value={formData.fechaEvento}
                                            onChange={handleInputChange}
                                            min={new Date().toISOString().split('T')[0]}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="numeroInvitados">Número de Invitados</label>
                                        <input
                                            type="number"
                                            id="numeroInvitados"
                                            name="numeroInvitados"
                                            value={formData.numeroInvitados}
                                            onChange={handleInputChange}
                                            min="1"
                                            placeholder="Ej: 150"
                                            required
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg btn-full"
                                    disabled={loading}
                                >
                                    {loading ? 'Creando...' : 'Crear Reserva'}
                                </button>
                            </form>
                        </div>
                    )}

                    {activeTab === 'listar' && (
                        <div className="reservas-list">
                            <h2>Reservas Registradas</h2>

                            {reservas.length === 0 ? (
                                <div className="empty-state">
                                    <p>No hay reservas registradas aún</p>
                                </div>
                            ) : (
                                <div className="table-wrapper">
                                    <table className="reservas-table">
                                        <thead>
                                            <tr>
                                                <th>ID</th>
                                                <th>Fecha Evento</th>
                                                <th>Cliente</th>
                                                <th>Hacienda</th>
                                                <th>Invitados</th>
                                                <th>Estado</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {reservas.map(reserva => (
                                                <tr key={reserva.id}>
                                                    <td>{reserva.id}</td>
                                                    <td>
                                                        {new Date(reserva.fecha_evento).toLocaleDateString('es-MX', {
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric',
                                                        })}
                                                    </td>
                                                    <td>
                                                        <div className="cliente-info">
                                                            <strong>{reserva.clientes.nombre_completo}</strong>
                                                            <span>{reserva.clientes.correo}</span>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <div className="hacienda-info">
                                                            <strong>{reserva.haciendas.nombre}</strong>
                                                            <span>{reserva.haciendas.municipio}</span>
                                                        </div>
                                                    </td>
                                                    <td>{reserva.numero_invitados}</td>
                                                    <td>
                                                        <span className={`badge badge-${reserva.estado.toLowerCase()}`}>
                                                            {reserva.estado}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
