import React from "react";

function Informacion() {
  return (
    <div className="container">
      <h1>Información</h1>
      <p style={{ color: "rgba(255, 255, 255, 0.83)" }}>Todo lo que necesitas saber sobre Goku's Power Arena.</p>

      <div style={{ display: "grid", gap: "16px", marginTop: "70px" }}>
        <div style={{ padding: "16px", borderRadius: "10px", background: "rgba(197, 191, 191, 0.05)" }}>
          <h3 style={{ color: "#ffcc00", }}>¿Qué es Goku's Power Arena?</h3>
          <p style={{ color: "#dcecff" }}>
            Una comunidad dedicada a la organización de torneos de combate, donde
            peleadores de todos los niveles compiten por el título de más fuerte.
          </p>
        </div>

        <div style={{ padding: "16px", borderRadius: "10px", background: "rgba(255,255,255,0.05)" }}>
          <h3 style={{ color: "#ffcc00" }}>Reglas generales</h3>
          <p style={{ color: "#dcecff" }}>
            Cada torneo se rige por un sistema de eliminación directa. Se prohíben
            ataques fuera del área designada y todo combate debe respetar al rival.
          </p>
        </div>

        <div style={{ padding: "16px", borderRadius: "10px", background: "rgba(255,255,255,0.05)" }}>
          <h3 style={{ color: "#ffcc00" }}>¿Cómo participar?</h3>
          <p style={{ color: "#dcecff" }}>
            Regístrate en la sección "Torneo", elige el torneo de tu interés y
            espera la confirmación de tu inscripción por correo.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Informacion;