import React, { useState } from "react";

function Contacto() {
  const [formData, setFormData] = useState({ nombre: "", asunto: "", correo: "", cuerpo: "" });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Mensaje de contacto:", formData);
    setEnviado(true);
    setFormData({ nombre: "", asunto: "", correo: "", cuerpo: "" });
  };

  const inputStyle = { width: "100%", padding: "10px", marginBottom: "12px", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.05)", color: "#f8fbff" };

  return (
    <div className="container">
      <h1>Contacto</h1>
      <p style={{ color: "#dcecff" }}>¿Tienes dudas o quieres proponer un torneo? Escríbenos.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginTop: "20px" }}>
        <form onSubmit={handleSubmit}>
          <label style={{ color: "#dcecff" }}>Nombre</label>
          <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} style={inputStyle} required />

          <label style={{ color: "#dcecff" }}>Asunto</label>
          <input type="text" name="asunto" value={formData.asunto} onChange={handleChange} style={inputStyle} required />

          <label style={{ color: "#dcecff" }}>Correo electrónico</label>
          <input type="email" name="correo" value={formData.correo} onChange={handleChange} style={inputStyle} required />

          <label style={{ color: "#dcecff" }}>Mensaje</label>
          <textarea name="cuerpo" value={formData.cuerpo} onChange={handleChange} style={{ ...inputStyle, minHeight: "120px", resize: "vertical" }} required />

          <button type="submit" style={{ background: "#ffcc00", color: "#05141f", borderRadius: "6px", padding: "10px 20px", fontWeight: "bold", border: "none", cursor: "pointer" }}>
            Enviar mensaje
          </button>

          {enviado && <p style={{ color: "#7eddf9", marginTop: "12px" }}>¡Gracias! Tu mensaje fue enviado correctamente.</p>}
        </form>

        <div style={{ padding: "16px", borderRadius: "10px", background: "rgba(255,255,255,0.05)", height: "fit-content" }}>
          <h3 style={{ color: "#ffcc00", marginTop: 0 }}>Contáctanos directamente</h3>
          <p style={{ color: "#dcecff" }}>📧 contacto@gokupowerarena.com</p>
          <p style={{ color: "#dcecff" }}>📞 +56 9 4874 7183</p>
          <p style={{ color: "#dcecff" }}>📍 Curicó, Región del Maule, Chile</p>
          <p style={{ color: "#dcecff" }}>🕒 Lunes a viernes, 10:00 - 11:00</p>
        </div>
      </div>
    </div>
  );
}

export default Contacto;