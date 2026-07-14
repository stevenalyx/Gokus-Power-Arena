import React, { useState } from "react";

function Galery() {
  const [filtro, setFiltro] = useState("Todos");
  const [imagenAmpliada, setImagenAmpliada] = useState(null);

  const imagenes = [
    { id: 1, url: "https://imagenes.hobbyconsolas.com/files/image_640_auto/uploads/imagenes/2023/04/25/6901bef49eeb7.jpeg", categoria: "Torneos", descripcion: "Gran final del torneo mundial" },
    { id: 2, url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj-M4ZX3gG7qFxIa6AJHkizQrdi0nqWfbn_AZEEGjRu2ByrnQPACPibfCydxpjl87g1wZ7F77ZMj9lu2zjDDwELirOSIlyhnSUycRcSrg0-t8whtmjjKzNdlBNz0DXkVDJ6elhIH2Rphas/s1600/Goku-_-Pull-ups.gif", categoria: "Entrenamientos", descripcion: "Entrenamiento físico previo" },
    { id: 3, url: "https://i.pinimg.com/736x/c1/d3/d7/c1d3d713b02d019c535317530107bd9e.jpg", categoria: "Eventos anteriores", descripcion: "Momento histórico del evento" },
  ];

  const categorias = ["Todos", "Torneos", "Entrenamientos", "Eventos anteriores"];
  const imagenesFiltradas = filtro === "Todos" ? imagenes : imagenes.filter(img => img.categoria === filtro);

  return (
    <div className="container" style={{ padding: "40px 20px 0px 20px", fontFamily: "'Segoe UI', sans-serif" }}>
      <h1 style={{ color: "#ffcc00", textAlign: "center", fontSize: "2.5rem" }}>Galería de Eventos</h1>
      <p style={{ color: "#dcecff", textAlign: "center", marginBottom: "40px" }}>Explora los momentos destacados.</p>
      
      <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap", marginBottom: "40px" }}>
        {categorias.map(cat => (
          <button key={cat} onClick={() => setFiltro(cat)} style={{ padding: "10px 20px", cursor: "pointer",
                                                          background: filtro === cat ? "#ffffff" : "rgba(255,255,255,0.1)",
                                                          border: "none", borderRadius: "20px",
                                                          color: filtro === cat ? "#000" : "#ffffff",
                                                          transition: "0.3s",
                                                          fontWeight: "600" }}>
            {cat}
          </button>
        ))}
      </div>


      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "30px" }}>
        {imagenesFiltradas.map((img) => (
          <div key={img.id} style={{ background: "rgba(255,255,255,0.05)",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    borderRadius: "15px",
                                    overflow: "hidden",
                                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                                    cursor: "pointer",
                                    display: "flex",
                                    flexDirection: "column",
                                    textAlign: "center" }} onMouseOver={(e) => { e.currentTarget.style.transform = "scale(1.05)";
                                                                                e.currentTarget.style.boxShadow = "0 10px 20px rgba(255, 204, 0, 0.2)"; }}
                                                                                onMouseOut={(e) => { e.currentTarget.style.transform = "scale(1)";
                                                                                e.currentTarget.style.boxShadow = "none"; }} onClick={() => setImagenAmpliada(img)}>

            
            <img src={img.url} alt={img.descripcion} style={{ width: "100%", height: "280px", objectFit: "cover", objectPosition: "center" }} />
            <div style={{ padding: "20px", marginTop: "auto" }}>
              <p style={{ color: "#fffffff3", margin: "0 0 10px 0", fontWeight: "bold", fontSize: "1.1rem" }}>{img.descripcion}</p>
              <span style={{ display: "inline-block", background: "#ffcc00",
                            border: "none", borderRadius: "10px",
                            color: "#000", padding: "2px 10px", fontSize: "0.75rem", fontWeight: "bold", textTransform: "uppercase" }}>{img.categoria}</span>
            </div>
          </div>
        ))}
      </div>

      {imagenAmpliada && (
        <div style={{ position: "fixed", top: 0, left: 0,
                                width: "100%", height: "100%", background: "rgba(0,0,0,0.85)",
                                backdropFilter: "blur(5px)", display: "flex", justifyContent: "center",
                                alignItems: "center", zIndex: 1000 }} onClick={() => setImagenAmpliada(null)}>

          <img src={imagenAmpliada.url} alt="Ampliada" style={{ maxWidth: "85%", maxHeight: "80%", borderRadius: "10px", boxShadow: "0 0 30px rgba(0,0,0,0.5)" }} />
        </div>
      )}
    </div>
  );
}

export default Galery;