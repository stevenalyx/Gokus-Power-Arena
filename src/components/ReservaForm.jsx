import React, { useState, useEffect } from "react";

function ReservaForm({ torneoPreseleccionado, usuario, onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    nombreCompleto: usuario?.nombre || "",
    correo: usuario?.correo || "",
    telefono: "",
    torneo: torneoPreseleccionado || "",
    cantidadEntradas: "",
    comentarios: "",
  });

  useEffect(() => {
    setFormData((prev) => ({ ...prev, torneo: torneoPreseleccionado || "" }));
  }, [torneoPreseleccionado]);

  const [errores, setErrores] = useState({});
  const [reservaExitosa, setReservaExitosa] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!formData.nombreCompleto.trim()) {
      nuevosErrores.nombreCompleto = "El nombre completo es obligatorio.";
    }

    if (!formData.correo.trim()) {
      nuevosErrores.correo = "El correo electrónico es obligatorio.";
    } else {
      const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regexCorreo.test(formData.correo)) {
        nuevosErrores.correo = "El formato del correo no es válido.";
      }
    }

    if (!formData.telefono.trim()) {
      nuevosErrores.telefono = "El teléfono es obligatorio.";
    }

    if (!formData.torneo) {
      nuevosErrores.torneo = "Debes seleccionar un torneo.";
    }

    if (!formData.cantidadEntradas) {
      nuevosErrores.cantidadEntradas = "La cantidad de entradas es obligatoria.";
    } else if (Number(formData.cantidadEntradas) < 1) {
      nuevosErrores.cantidadEntradas = "Debes reservar al menos 1 entrada.";
    }

    return nuevosErrores;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setReservaExitosa(false);

    const nuevosErrores = validarFormulario();
    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length > 0) {
      return;
    }

    const reservasPrevias = JSON.parse(localStorage.getItem("reservas")) || [];
    const reservasPerfilPrevias = JSON.parse(localStorage.getItem("misReservas")) || [];
    const torneosInscritosPrevios = JSON.parse(localStorage.getItem("misTorneos")) || [];
    const usuarioCorreo = (usuario?.correo || formData.correo || "").trim().toLowerCase();

    const nuevaReserva = {
      id: Date.now(),
      ...formData,
      cantidadEntradas: Number(formData.cantidadEntradas),
      usuarioCorreo,
      evento: formData.torneo,
      detalle: `${formData.cantidadEntradas} entrada(s)${formData.comentarios ? ` · ${formData.comentarios}` : ""}`,
    };

    const nuevoTorneoInscrito = {
      id: Date.now(),
      nombre: formData.torneo,
      fecha: new Date().toLocaleDateString("es-CL"),
      descripcion: `${formData.cantidadEntradas} entrada(s)${formData.comentarios ? ` · ${formData.comentarios}` : ""}`,
      usuarioCorreo,
    };

    localStorage.setItem("reservas", JSON.stringify([...reservasPrevias, nuevaReserva]));
    localStorage.setItem("misReservas", JSON.stringify([...reservasPerfilPrevias, nuevaReserva]));
    localStorage.setItem("misTorneos", JSON.stringify([...torneosInscritosPrevios, nuevoTorneoInscrito]));

    setReservaExitosa(true);

    setTimeout(() => {
      if (onSuccess) onSuccess();
    }, 1800);
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "4px",
    borderRadius: "6px",
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.05)",
    color: "#f8fbff",
  };

  const errorStyle = {
    color: "#ff6b6b",
    fontSize: "0.85rem",
    margin: "0 0 12px",
  };

  return (
    <div>
      <h3 style={{ color: "#ffcc00", textAlign: "center", marginBottom: "6px" }}>Reserva tu cupo</h3>

      {torneoPreseleccionado && (
        <p style={{ color: "#dcecff", textAlign: "center", marginBottom: "16px" }}>
          Torneo: <strong style={{ color: "#ffcc00" }}>{torneoPreseleccionado}</strong>
        </p>
      )}

      {!usuario?.correo && (
        <p style={{ color: "#ffcc00", fontSize: "0.85rem", textAlign: "center", marginBottom: "12px" }}>
          ⚠️ Inicia sesión para que esta reserva aparezca en tu perfil.
        </p>
      )}

      <form onSubmit={handleSubmit} style={{ textAlign: "left" }}>
        <label style={{ color: "#dcecff" }}>Nombre completo</label>
        <input type="text" name="nombreCompleto" value={formData.nombreCompleto} onChange={handleChange} style={inputStyle} />
        {errores.nombreCompleto && <p style={errorStyle}>{errores.nombreCompleto}</p>}

        <label style={{ color: "#dcecff" }}>Correo electrónico</label>
        <input type="email" name="correo" value={formData.correo} onChange={handleChange} style={inputStyle} />
        {errores.correo && <p style={errorStyle}>{errores.correo}</p>}

        <label style={{ color: "#dcecff" }}>Teléfono</label>
        <input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} style={inputStyle} />
        {errores.telefono && <p style={errorStyle}>{errores.telefono}</p>}

        <label style={{ color: "#dcecff" }}>Cantidad de entradas</label>
        <input type="number" name="cantidadEntradas" value={formData.cantidadEntradas} onChange={handleChange} min="1" style={inputStyle} />
        {errores.cantidadEntradas && <p style={errorStyle}>{errores.cantidadEntradas}</p>}

        <label style={{ color: "#dcecff" }}>Comentarios adicionales</label>
        <textarea name="comentarios" value={formData.comentarios} onChange={handleChange} rows="3" style={{ ...inputStyle, resize: "vertical" }} />

        {reservaExitosa ? (
          <p style={{ color: "#3bcbff", marginTop: "14px", textAlign: "center", fontWeight: "bold" }}>
            ¡Reserva realizada con éxito! Te esperamos en el torneo.
          </p>
        ) : (
          <div className="modal-actions" style={{ marginTop: "14px" }}>
            <button type="button" className="btn-cancelar" onClick={onCancel}>
              Cancelar
            </button>
            <button type="submit" className="btn-aceptar">
              Reservar cupo
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

export default ReservaForm;