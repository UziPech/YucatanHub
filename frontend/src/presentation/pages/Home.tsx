/**
 * Página: Home - Diseño limpio sin emojis
 */

import { Link } from 'react-router-dom';
import './Home.css';

export function Home() {
    return (
        <div className="home">
            <section className="hero-gradient">
                <div className="container hero-content">
                    <div className="hero-text fade-in">
                        <h1 className="hero- title">
                            Descubre las <span className="highlight">Haciendas</span> más Hermosas de Yucatán
                        </h1>
                        <p className="hero-subtitle">
                            Vive experiencias únicas en recintos históricos llenos de tradición,
                            elegancia y el encanto inigualable de la cultura yucateca.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/haciendas" className="btn btn-primary btn-lg">
                                Explorar Haciendas
                            </Link>
                            <Link to="/reservas" className="btn btn-secondary btn-lg">
                                Crear Reserva
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="features">
                <div className="container">
                    <h2 className="section-title text-center">Por qué YucatanHub</h2>

                    <div className="grid grid-3">
                        <div className="card feature-card fade-in">
                            <h3>Haciendas Auténticas</h3>
                            <p>
                                Más de 50 haciendas históricas en toda la península,
                                cada una con su encanto único y arquitectura colonial.
                            </p>
                        </div>

                        <div className="card feature-card fade-in">
                            <h3>Servicios Premium</h3>
                            <p>
                                Bodas, tours y pasadías con servicios de primera clase,
                                gastronomía regional y atención personalizada.
                            </p>
                        </div>

                        <div className="card feature-card fade-in">
                            <h3>Tradición Yucateca</h3>
                            <p>
                                Vive la auténtica experiencia yucateca con ceremonias mayas,
                                artesanías locales y sabores tradicionales.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="container text-center">
                    <h2>Listo para tu Evento Soñado</h2>
                    <p className="cta-description">
                        Encuentra la hacienda perfecta y crea recuerdos inolvidables
                    </p>
                    <Link to="/haciendas" className="btn btn-primary btn-lg">
                        Ver Todas las Haciendas
                    </Link>
                </div>
            </section>
        </div>
    );
}
