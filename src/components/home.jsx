import React from "react";
import { Link } from "react-router-dom";
import heroImg from "../assets/hero.png";
import "../App.css";

function Home() {
  const [modoPoder, setModoPoder] = React.useState(false);
  const [nivelPoder, setNivelPoder] = React.useState(0);

React.useEffect(() => {
  if (!modoPoder) {
    setNivelPoder(0);
    return;
  }

  const intervalo = setInterval(() => {
    setNivelPoder((prev) => {
      if (prev >= 100) return 100;
      const incremento = Math.floor(Math.random() * 8) + 1; // entre 1 y 8
      return Math.min(prev + incremento, 100);
    });
  }, 80);

  return () => clearInterval(intervalo);
}, [modoPoder]);

// alternacion de poder
const particulas = Array.from({ length:12});
  return (
    <div className="container">

{/* Banner animado */}
    <section className={`banner-power ${modoPoder ? "activo" : ""}`}>
      <span className="banner-ring r1"></span>
      <span className="banner-ring r2"></span>
      <span className="banner-ring r3"></span>
      <span className="banner-ring r4"></span>

{modoPoder &&
        particulas.map((_, i) => (
          <span
            key={i}
            className="particula"
            style={{ left: `${4 + i * 8}%`, animationDelay: `${i * 0.3}s` }}></span>
        ))}

<div className="banner-content">
<span className="banner-eyebrow">Entrena. Compite. Destaca.</span>
<h1 className="banner-title">¡Supera tus límites y alcanza tu máximo poder!</h1>

<div className="banner-buttons">
  <Link to="/torneos" className="btn-power-primary">
    Ver torneos
    </Link>
    <button className="btn-power-secondary" onClick={() => setModoPoder((prev) => !prev)}>
      {modoPoder ? "Desactivar modo poder" : "Activar modo poder"}
    </button>
  </div>

{modoPoder && (
  <>
    <div className="power-meter">
      <div className="power-meter-fill" style={{ width: `${nivelPoder}%` }}></div>
    </div>
    <p className="power-label">Tu nivel de poder: {nivelPoder}%</p>
  </>
)}
</div>
</section>


      <section style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "24px", alignItems: "center" }}>
        <div>
          <p style={{ color: "#7eddf9", fontWeight: "bold", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "8px" }}>Comunidad competitiva</p>
          <h1>¡Bienvenido a Goku's Power Arena!</h1>
          <p style={{ color: "#dcecff", fontSize: "1.05rem", lineHeight: "1.7" }}>
            Goku's Power Arena es el espacio donde los peleadores más apasionados se reúnen para competir,
            entrenar y compartir experiencias en un ambiente lleno de energía, estrategia y emoción.
            Aquí podrás conocer los próximos torneos, leer publicaciones de la comunidad y participar en eventos especiales.
          </p>
          <div style={{ display: "flex", gap: "12px", marginTop: "16px", flexWrap: "wrap" }}>
            <Link to="/torneos" style={{ background: "#ffcc00", color: "#05141f", borderRadius: "6px", padding: "10px 18px", fontWeight: "bold", textDecoration: "none" }}>
              Ver torneos
            </Link>
            <Link to="/register" style={{ background: "rgba(255,255,255,0.08)", color: "#f8fbff", border: "1px solid rgba(255,255,255,0.16)", borderRadius: "6px", padding: "10px 18px", fontWeight: "bold", textDecoration: "none" }}>
              Regístrate
            </Link>
          </div>
        </div>
        <img src={heroImg} alt="Goku's Power Arena" style={{ width: "100%", borderRadius: "16px" }} />
      </section>

      <section style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px", marginTop: "32px" }}>
        <div style={{ padding: "16px", borderRadius: "10px", background: "rgba(255,255,255,0.05)" }}>
          <h3 style={{ color: "#ffcc00", margin: "0 0 8px" }}>+50 torneos</h3>
          <p style={{ color: "#dcecff", margin: 0 }}>Realizados desde nuestros inicios.</p>
        </div>
        <div style={{ padding: "16px", borderRadius: "10px", background: "rgba(255,255,255,0.05)" }}>
          <h3 style={{ color: "#ffcc00", margin: "0 0 8px" }}>+500 peleadores</h3>
          <p style={{ color: "#dcecff", margin: 0 }}>Forman parte de nuestra comunidad.</p>
        </div>
        <div style={{ padding: "16px", borderRadius: "10px", background: "rgba(255,255,255,0.05)" }}>
          <h3 style={{ color: "#ffcc00", margin: "0 0 8px" }}>100% gratuito</h3>
          <p style={{ color: "#dcecff", margin: 0 }}>Para inscribirte y participar.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;