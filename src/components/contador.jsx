import React, { useState, useEffect } from "react";

function calcularTiempoRestante(fechaEvento) {
  const diferencia = new Date(fechaEvento) - new Date();
  if (diferencia <= 0) return null;

  return {
    dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),
    horas: Math.floor((diferencia / (1000 * 60 * 60)) % 24),
    minutos: Math.floor((diferencia / (1000 * 60)) % 60),
    segundos: Math.floor((diferencia / 1000) % 60),
  };
}

function Countdown({ fechaEvento }) {
  const [tiempo, setTiempo] = useState(() => calcularTiempoRestante(fechaEvento));

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTiempo(calcularTiempoRestante(fechaEvento));
    }, 1000);
    return () => clearInterval(intervalo);
  }, [fechaEvento]);

  if (!tiempo) {
    return <span style={{ color: "#ff6b6b", fontWeight: "bold" }}>¡El evento ya comenzó!</span>;
  }

  const bloqueStyle = {
    display: "inline-flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "6px 10px",
    borderRadius: "8px",
    background: "rgba(255,204,0,0.12)",
    minWidth: "50px",
  };

  return (
    <div style={{ display: "flex", gap: "8px", marginTop: "8px", justifyContent: "center"}}>
      <div style={bloqueStyle}><strong style={{ color: "#ffcc00", fontSize: "1.1rem" }}>{tiempo.dias}</strong><span style={{ fontSize: "0.7rem", color: "#dcecff" }}>días</span></div>
      <div style={bloqueStyle}><strong style={{ color: "#ffcc00", fontSize: "1.1rem" }}>{tiempo.horas}</strong><span style={{ fontSize: "0.7rem", color: "#dcecff" }}>hrs</span></div>
      <div style={bloqueStyle}><strong style={{ color: "#ffcc00", fontSize: "1.1rem" }}>{tiempo.minutos}</strong><span style={{ fontSize: "0.7rem", color: "#dcecff" }}>min</span></div>
      <div style={bloqueStyle}><strong style={{ color: "#ffcc00", fontSize: "1.1rem" }}>{tiempo.segundos}</strong><span style={{ fontSize: "0.7rem", color: "#dcecff" }}>seg</span></div>
    </div>
  );
}

export default Countdown;