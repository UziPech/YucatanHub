/**
 * Componente: Footer - Diseño limpio sin emojis
 */

import './Footer.css';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3 className="footer-title">YucatanHub</h3>
                        <p className="footer-description">
                            Conectando tradición y modernidad en la gestión de eventos para haciendas yucatecas.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-subtitle">Navegación</h4>
                        <ul className="footer-links">
                            <li><a href="/">Inicio</a></li>
                            <li><a href="/haciendas">Haciendas</a></li>
                            <li><a href="/reservas">Reservas</a></li>
                            <li><a href="/consultas">Consultas</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-subtitle">Contacto</h4>
                        <ul className="footer-links">
                            <li><strong>Email:</strong> info@yucatanhub.com</li>
                            <li><strong>Teléfono:</strong> +52 999 123 4567</li>
                            <li><strong>Ubicación:</strong> Mérida, Yucatán</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} YucatanHub. Desarrollado en Yucatán.</p>
                </div>
            </div>
        </footer>
    );
}
