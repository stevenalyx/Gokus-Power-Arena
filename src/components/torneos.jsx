import React from "react";
import Countdown from "./contador.jsx";
import { useLocalStorage } from "../localStorage/LocalStorage";
import ReservaForm from "./ReservaForm.jsx";


// Componente de Promociones añadido
const TarjetaPromocion = ({ titulo, descripcion }) => (
  <div style={{
    background: "#bdbbb73e",
    color: "#fcfcfc",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    border: "2px solid #e6b800",
    boxShadow: "0 4px 15px rgba(255, 244, 45, 0.92)",
  }}>
    <h4 style={{ margin: "0 0 10px 0" }}>{titulo}</h4>
    <p style={{ margin: 0, fontWeight: "bold" }}>{descripcion}</p>
  </div>
);

function Torneos({usuario}) {
  const torneos = [
    {
      id: 1,
      nombre: "Torneo del Poder",
      fecha: "2026-12-15T10:00:00",
      lugar: "Coliseo Central, Curicó",
      categoria: "Combate individual",
      nivelRecomendado: "Avanzado",
      invitado: "Maestro Roshi",
      video: "https://www.youtube.com/embed/TBhJnVi56ng",
      cupos: 32,
      imagen: "https://static.wikia.nocookie.net/dragonball/images/e/ed/Goku_SSJ_%28Batalla_de_los_dioses%29.jpg/revision/latest?cb=20170621224740&path-prefix=es",
      descripcion: "El torneo más esperado del año, con peleadores de todo el mundo.",
    },
    {
      id: 2,
      nombre: "Copa Saiyajin",
      fecha: "2026-08-15T15:00:00",
      lugar: "Arena Norte, Santiago",
      categoria: "Equipos",
      nivelRecomendado: "Intermedio",
      invitado: "Vegeta",
      video: "https://www.youtube.com/embed/zff9ylY5SvI",
      cupos: 16,
      imagen: "https://img.magnific.com/vector-premium/trofeos-copa-ilustrador-dibujos-animados-icono-vectorial-aislado_679085-768.jpg?semt=ais_hybrid&w=740&q=80",
      descripcion: "Un torneo exclusivo para los guerreros más fuertes de la galaxia.",
    },
    {
      id: 3,
      nombre: "Arena Definitiva",
      fecha: "2026-07-15T12:00:00",
      lugar: "Estadio Poder Máximo, Talca",
      categoria: "Combate libre",
      nivelRecomendado: "Todo nivel",
      invitado: "Piccolo",
      video: "https://www.youtube.com/embed/GCKA1eW3oX8",
      cupos: 64,
      imagen: "https://i.pinimg.com/736x/92/ca/90/92ca903381b0a5983cae6fa1a233e658.jpg",
      descripcion: "El evento con más cupos del año. ¡No te lo pierdas!",
    },
  ];

  const [torneoSeleccionado, setTorneoSeleccionado] = React.useState(null);
  const [modalVisible, setModalVisible] = React.useState(false);
  const [toastVisible, setToastVisible] = React.useState(false);

  const abrirModal = (torneo) => {
    setTorneoSeleccionado(torneo);
    setModalVisible(true);
  };

  const cerrarModal = () => {
    setTorneoSeleccionado(null);
    setModalVisible(false);
  };

  const handleReservaExitosa = () => {
    setModalVisible(false);
    setTorneoSeleccionado(null);
    setToastVisible(true);
    setTimeout(() => {
      setToastVisible(false);
    }, 3000);
  };

  return (
    <div className="container">
      <h1>Torneos activos</h1>
      <p style={{ color: "#dcecff" }}>Inscríbete y demuestra tu poder en la próxima competencia.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "70px", marginTop: "50px" }}>
        {torneos.map((torneo) => (
          <div
            key={torneo.id}
            style={{
              display: "flex",
              flexDirection: "column",
              height: "100%",
              padding: "20px",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <h3 style={{ color: "#ffcc00", margin: "0 0 20px", textAlign: "center" }}>{torneo.nombre}</h3>
            <img
              src={torneo.imagen}
              alt={`Imagen de referencia de ${torneo.nombre}`}
              style={{ width: "100%", height: "300px", objectFit: "cover", borderRadius: "8px", marginBottom: "12px" }}
            />
            <p style={{ color: "rgb(255, 255, 255)", margin: "0 0 50px", textAlign: "center" }}>{torneo.descripcion}</p>
            <p style={{ color: "#9fc7da", margin: "0 0 4px", fontSize: "0.85rem" }}>• Fecha: {new Date(torneo.fecha).toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" })}</p>
            <p style={{ color: "#95c7df", margin: "0 0 4px", fontWeight: "bold", fontSize: "0.85rem" }}>• Hora: {new Date(torneo.fecha).toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" })}</p>
            <p style={{ color: "#9fc7da", margin: "0 0 4px", fontSize: "0.85rem" }}>• Lugar: {torneo.lugar}</p>
            <p style={{ color: "#9fc7da", margin: "0 0 4px", fontSize: "0.85rem" }}>• Categoría: {torneo.categoria}</p>
            <p style={{ color: "#9fc7da", margin: "0 0 4px", fontSize: "0.85rem" }}>• Nivel Recomendado: {torneo.nivelRecomendado}</p>
            <p style={{ color: "#9fc7da", margin: "0 0 30px", fontSize: "0.85rem" }}>• Invitado: {torneo.invitado}</p>
            <p style={{ color: "#ffe460", margin: "0 0 8px", fontSize: "0.85rem" }}>• <b>Cupos: {torneo.cupos} peleadores</b></p>

            <div style={{ textAlign: "center" }}>
              <Countdown fechaEvento={torneo.fecha} />
            </div>

            <div style={{ marginTop: "12px", borderRadius: "8px", overflow: "hidden" }}>
              <iframe
                width="100%"
                height="140"
                src={torneo.video}
                title={`Video promocional ${torneo.nombre}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <button
              className="nav-link btn"
              onClick={() => abrirModal(torneo)}
              style={{
                marginTop: "auto",
                background: "#ffcc00",
                color: "#000000",
                borderRadius: "6px",
                padding: "8px 16px",
                border: "none",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Inscribirse
            </button>
          </div>
        ))}
      </div>

      {/* Sección de Promociones integrada */}
      <section style={{ marginTop: "80px", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "40px" }}>
        <h2 style={{ color: "#ffffff", marginBottom: "30px", textAlign: "center" }}>¡ Promociones Especiales !</h2>
        
        <div style={{ display: "flex", alignItems: "center", gap: "30px", flexWrap: "wrap" }}>
  
          {/* Contenedor de las tarjetas (ahora ocupa el 70% del espacio) */}
          <div style={{ flex: "2", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
            <TarjetaPromocion titulo="Descuento Estudiante" descripcion="20% OFF presentando tu TNE." />
            <TarjetaPromocion titulo="Torneo 2x1" descripcion="Entrada doble para cualquier evento." />
            <TarjetaPromocion titulo="Entrenamiento Gratis" descripcion="Inscripción sin costo al primer día." />
            <TarjetaPromocion titulo="Pack Familiar" descripcion="4 personas pagan solo 3 entradas." />
          </div>
        </div>
      </section>


      {modalVisible && torneoSeleccionado && (
        <div className="modal-overlay" onClick={cerrarModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "520px" }}>
            <ReservaForm
              torneoPreseleccionado={torneoSeleccionado.nombre}
              usuario={usuario}
              onCancel={cerrarModal}
              onSuccess={handleReservaExitosa}
            />
          </div>
        </div>
      )}

      {toastVisible && (
        <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 11 }}>
          <div className="toast show" role="alert" aria-live="assertive" aria-atomic="true">
            <div className="toast-header">
              <strong className="me-auto">Torneos</strong>
              <small>Justo ahora</small>
              <button
                type="button"
                className="btn-close"
                onClick={() => setToastVisible(false)}
                aria-label="Close"
              ></button>
            </div>
            <div className="toast-body">
                ¡Te has inscrito correctamente!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Torneos;