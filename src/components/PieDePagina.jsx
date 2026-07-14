import React from "react";

function PieDePagina() {
    const [email, setEmail] = React.useState("");
    const [suscrito, setSuscrito] = React.useState(false);

    const handleSubscribe = (event) => {
        event.preventDefault();
        if (!email) return;
        console.log("Suscripción registrada:", email);
        setSuscrito(true);
        setEmail("");
        setTimeout(() => setSuscrito(false), 3000);
    };

    return (
        <footer className="footer-main">
        <div className="footer-grid">

            {/* Información de contacto */}
            <div className="footer-col">
            <h3>Contacto</h3>
            <p>Correo: contacto@gokuspowerarena.cl</p>
            <p>Teléfono: +56 9 4578 0016</p>
            </div>

            {/* Dirección de recinto */}
            <div className="footer-col">
            <h3>Ubicación</h3>
            <p>Av. Los Guerreros 888</p>
            <p>Curicó, Región del Maule, Chile</p>
            </div>

            {/* Enlaces a redes sociales */}
            <div className="footer-col">
            <h3>Síguenos</h3>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter / X</a>
            </div>

            {/* Formulario de suscripción al boletín */}
            <div className="footer-col">
            <h3>Boletín</h3>
            <p>Recibe novedades de torneos.</p>
            <form className="footer-form" onSubmit={handleSubscribe}>
                <input
                type="email"
                placeholder="Tu correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                />
                <button type="submit">Suscribirme</button>
            </form>
            {suscrito && <p className="footer-success">¡Gracias por suscribirte!</p>}
            </div>

        </div>

        {/* Mapa de ubicación */}
        <div className="footer-map">
            <iframe
            title="Mapa de ubicación"
            src="https://www.google.com/maps?q=Curic%C3%B3,Chile&output=embed"
            width="100%"
            height="150"
            style={{ border: 0 }}
            loading="lazy"
            ></iframe>
        </div>

        <p className="footer-copy">© {new Date().getFullYear()} Goku's Power Arena. Todos los derechos reservados.</p>
        </footer>
    );
}

export default PieDePagina;