/**
 * Componente: Navbar
 * Barra de navegación con diseño Apple + Yucateco
 */

import { Link } from 'react-router-dom';
import './Navbar.css';

export function Navbar() {
    return (
        <nav className="navbar glass">
            <div className="container">
                <div className="navbar-content">
                    {/* Logo */}
                    <Link to="/" className="navbar-logo">
                        <svg className="logo-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 21h18M4 18h16M6 15h12M8 12h8M10 9h4M12 3l-9 9h18l-9-9z" />
                        </svg>
                        <span className="logo-text">YucatanHub</span>
                    </Link>

                    {/* Navigation Links */}
                    <ul className="navbar-links">
                        <li>
                            <Link to="/" className="nav-link">
                                Inicio
                            </Link>
                        </li>
                        <li>
                            <Link to="/haciendas" className="nav-link">
                                Haciendas
                            </Link>
                        </li>
                        <li>
                            <Link to="/reservas" className="nav-link">
                                Reservas
                            </Link>
                        </li>
                        <li>
                            <Link to="/consultas" className="nav-link">
                                Consultas
                            </Link>
                        </li>
                    </ul>

                    {/* CTA Button */}
                    <Link to="/reservas" className="btn btn-primary navbar-cta">
                        Reservar Ahora
                    </Link>
                </div>
            </div>
        </nav>
    );
}
