import React from "react";
import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "../localStorage/LocalStorage";

function Perfil({ usuario, setUsuario }) {
  const navigate = useNavigate();
  const [reservas] = useLocalStorage("misReservas", []);
  const [torneosInscritos] = useLocalStorage("misTorneos", []);
  const [historial] = useLocalStorage("misHistorial", []);
  const usuarioCorreo = (usuario?.correo || "").trim().toLowerCase();

  const perteneceAlUsuario = (item) => {
    const correoItem = (item?.usuarioCorreo || item?.correo || "").trim().toLowerCase();
    return Boolean(correoItem) && correoItem === usuarioCorreo;
  };

  const reservasUsuario = (reservas || []).filter(perteneceAlUsuario);
  const torneosUsuario = (torneosInscritos || []).filter(perteneceAlUsuario);
  const historialUsuario = (historial || []).filter(perteneceAlUsuario);

  const [editando, setEditando] = React.useState(false);
  const [formEdicion, setFormEdicion] = React.useState(usuario);

  React.useEffect(() => {
    if (!usuario?.nombre) {
      navigate("/register");
      return;
    }
    setFormEdicion(usuario);
  }, [usuario, navigate]);

  const handleEditChange = (event) => {
    const { name, value } = event.target;
    setFormEdicion((prev) => ({ ...prev, [name]: value }));
  };

  const guardarEdicion = (event) => {
    event.preventDefault();
    setUsuario(formEdicion);
    setEditando(false);
  };

  const cerrarSesion = () => {
    setUsuario({ nombre: "", correo: "" });
    navigate("/register");
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.05)",
    color: "#f8fbff",
  };

  const sectionStyle = {
    marginBottom: "24px",
    padding: "22px",
    borderRadius: "18px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.12)",
  };

  return (
    <div className="container" style={{ padding: "24px 24px 40px" }}>
      <h1 style={{ color: "#ffcc00", marginBottom: "18px" }}>Perfil de usuario</h1>
      <div style={{ display: "grid", gap: "24px" }}>
        <div style={sectionStyle}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "72px",
                height: "72px",
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: "#ffcc00",
                color: "#05141f",
                fontSize: "2rem",
                fontWeight: "700",
              }}
            >
              {usuario.nombre?.charAt(0).toUpperCase() || "?"}
            </div>
            <div>
              <h2 style={{ margin: 0, color: "#f8fbff" }}>{usuario.nombre}</h2>
              <p style={{ margin: "6px 0 0", color: "#dcecff" }}>{usuario.correo}</p>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "14px", marginTop: "20px" }}>
            <div style={{ padding: "18px", borderRadius: "16px", background: "rgba(255,255,255,0.08)" }}>
              <strong style={{ display: "block", color: "#ffcc00", fontSize: "1.4rem" }}>{reservasUsuario.length}</strong>
              <span style={{ color: "#dcecff" }}>Reservas</span>
            </div>
            <div style={{ padding: "18px", borderRadius: "16px", background: "rgba(255,255,255,0.08)" }}>
              <strong style={{ display: "block", color: "#ffcc00", fontSize: "1.4rem" }}>{torneosUsuario.length}</strong>
              <span style={{ color: "#dcecff" }}>Torneos inscritos</span>
            </div>
            <div style={{ padding: "18px", borderRadius: "16px", background: "rgba(255,255,255,0.08)" }}>
              <strong style={{ display: "block", color: "#ffcc00", fontSize: "1.4rem" }}>{historialUsuario.length}</strong>
              <span style={{ color: "#dcecff" }}>Historial</span>
            </div>
          </div>

          <div style={{ marginTop: "20px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              onClick={() => setEditando(true)}
              style={{ background: "#ffcc00", color: "#05141f", padding: "10px 18px", borderRadius: "10px", border: "none", cursor: "pointer", fontWeight: "700" }}
            >
              Editar datos básicos
            </button>
            <button
              onClick={cerrarSesion}
              style={{ background: "rgba(255,255,255,0.08)", color: "#f8fbff", padding: "10px 18px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.16)", cursor: "pointer" }}
            >
              Cerrar sesión
            </button>
          </div>
        </div>

        <div style={sectionStyle}>
          <h2 style={{ marginBottom: "16px", color: "#f8fbff" }}>Datos de perfil</h2>
          {editando ? (
            <form onSubmit={guardarEdicion} style={{ display: "grid", gap: "14px" }}>
              <label style={{ color: "#dcecff" }}>
                Nombre de usuario
                <input
                  type="text"
                  name="nombre"
                  value={formEdicion.nombre}
                  onChange={handleEditChange}
                  style={inputStyle}
                  required
                />
              </label>
              <label style={{ color: "#dcecff" }}>
                Correo electrónico
                <input
                  type="email"
                  name="correo"
                  value={formEdicion.correo}
                  onChange={handleEditChange}
                  style={inputStyle}
                  required
                />
              </label>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "8px" }}>
                <button type="submit" style={{ background: "#4ade80", color: "#05141f", padding: "10px 18px", borderRadius: "10px", border: "none", cursor: "pointer", fontWeight: "700" }}>
                  Guardar cambios
                </button>
                <button type="button" onClick={() => setEditando(false)} style={{ background: "rgba(255,255,255,0.08)", color: "#f8fbff", padding: "10px 18px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.16)", cursor: "pointer" }}>
                  Cancelar
                </button>
              </div>
            </form>
          ) : (
            <div style={{ display: "grid", gap: "12px" }}>
              <p style={{ margin: 0, color: "#dcecff" }}><strong>Nombre:</strong> {usuario.nombre}</p>
              <p style={{ margin: 0, color: "#dcecff" }}><strong>Correo:</strong> {usuario.correo}</p>
            </div>
          )}
        </div>

        <div style={sectionStyle}>
          <h2 style={{ marginBottom: "16px", color: "#f8fbff" }}>Reservas</h2>
          {reservasUsuario.length ? (
            <ul style={{ paddingLeft: "20px", color: "#dcecff" }}>
              {reservasUsuario.map((reserva, index) => (
                <li key={index} style={{ marginBottom: "10px" }}>
                  <strong>{reserva.evento || reserva.titulo || `Reserva ${index + 1}`}</strong>
                  <p style={{ margin: "4px 0 0" }}>{reserva.descripcion || reserva.detalle || "Sin detalles adicionales"}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: "#9fc7da" }}>No tienes reservas registradas aún.</p>
          )}
        </div>

        <div style={sectionStyle}>
          <h2 style={{ marginBottom: "16px", color: "#f8fbff" }}>Torneos inscritos</h2>
          {torneosUsuario.length ? (
            <ul style={{ paddingLeft: "20px", color: "#dcecff" }}>
              {torneosUsuario.map((torneo, index) => (
                <li key={index} style={{ marginBottom: "10px" }}>
                  <strong>{torneo.nombre || `Torneo ${index + 1}`}</strong>
                  <p style={{ margin: "4px 0 0" }}>{torneo.fecha || torneo.descripcion || "Detalles no disponibles"}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: "#9fc7da" }}>Aún no estás inscrito en ningún torneo.</p>
          )}
        </div>

        <div style={sectionStyle}>
          <h2 style={{ marginBottom: "16px", color: "#f8fbff" }}>Historial</h2>
          {historialUsuario.length ? (
            <ul style={{ paddingLeft: "20px", color: "#dcecff" }}>
              {historialUsuario.map((item, index) => (
                <li key={index} style={{ marginBottom: "10px" }}>
                  <strong>{item.titulo || `Actividad ${index + 1}`}</strong>
                  <p style={{ margin: "4px 0 0" }}>{item.detalle || item.fecha || "Sin detalles"}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: "#9fc7da" }}>No hay historial disponible aún.</p>
          )}
        </div>
      </div>
    </div>
  );
}


export default Perfil;