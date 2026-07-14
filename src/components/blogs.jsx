import React, { useState } from "react";
import { useLocalStorage } from "../localStorage/LocalStorage";

function Blogs() {
  const blogsIniciales = [
    {
      id: 1,
      titulo: "5 consejos para mejorar tu entrenamiento",
      resumen: "Pequeños ajustes en tu rutina diaria que marcan una gran diferencia en tu poder de pelea.",
      contenido:
        "Entrenar bien no se trata solo de esfuerzo, sino de constancia e inteligencia. Primero, calienta siempre antes de exigirte al máximo. Segundo, varía tus ejercicios para no estancarte. Tercero, descansa lo suficiente: el cuerpo también crece en el descanso. Cuarto, aliméntate acorde a tu nivel de exigencia. Y quinto, entrena acompañado: la competencia sana te empuja a superarte cada día.",
      imagen: "https://static.wikia.nocookie.net/dragonball/images/e/ed/Goku_SSJ_%28Batalla_de_los_dioses%29.jpg/revision/latest?cb=20170621224740&path-prefix=es",
      fecha: "2 de julio, 2026",
      autor: "Goku",
      votos: 0,
      favorito: false,
      comentarios: [],
      esPropia: false,
    },
    {
      id: 2,
      titulo: "La importancia de nunca rendirse",
      resumen: "Perder una batalla no significa perder la guerra. Aquí te contamos por qué la perseverancia lo es todo.",
      contenido:
        "Cada gran peleador ha caído antes de levantarse más fuerte. Rendirse es la única forma segura de perder. Cuando sientas que ya no puedes más, recuerda que ese límite también se puede entrenar. La derrota no es el final, es información: te dice qué mejorar para la próxima pelea. Los guerreros más fuertes no son los que nunca cayeron, sino los que siempre se levantaron.",
      imagen: "https://i.pinimg.com/736x/92/ca/90/92ca903381b0a5983cae6fa1a233e658.jpg",
      fecha: "13 de julio, 2026",
      autor: "Goku",
      votos: 0,
      favorito: false,
      likedBy: [],
      comentarios: [],
      esPropia: false,
    },
    {
      id: 3,
      titulo: "Cómo prepararse para un torneo",
      resumen: "Los días previos a la competencia son tan importantes como la pelea misma. Aquí una guía rápida.",
      contenido:
        "La semana antes de un torneo, reduce la intensidad del entrenamiento para llegar fresco. Revisa tu descanso y tu alimentación, evitando cambios bruscos de última hora. Visualiza tus combates mentalmente y define un plan de pelea flexible. El día del torneo, llega temprano, estírate bien y mantén la calma: los nervios gastan energía que vas a necesitar en la arena.",
      imagen: "https://img.magnific.com/vector-premium/trofeos-copa-ilustrador-dibujos-animados-icono-vectorial-aislado_679085-768.jpg?semt=ais_hybrid&w=740&q=80",
      fecha: "20 de julio, 2026",
      autor: "Goku",
      votos: 0,
      favorito: false,
      likedBy: [],
      comentarios: [],
      esPropia: false,
    },
    {
      id: 4,
      titulo: "Técnicas básicas para principiantes",
      resumen: "Si recién empiezas en las artes marciales, estos son los fundamentos que debes dominar primero.",
      contenido:
        "Antes de pensar en técnicas avanzadas, domina la base: postura correcta, respiración controlada y equilibrio. Practica golpes y bloqueos lentamente hasta que tu cuerpo los memorice, y solo después gana velocidad. La disciplina en los fundamentos es lo que separa a un principiante de un peleador sólido con el tiempo. No hay atajos: cada maestro empezó exactamente donde tú estás ahora.",
      imagen: "https://static.wikia.nocookie.net/dragonball/images/e/ed/Goku_SSJ_%28Batalla_de_los_dioses%29.jpg/revision/latest?cb=20170621224740&path-prefix=es",
      fecha: "28 de julio, 2026",
      autor: "Goku",
      votos: 0,
      favorito: false,
      likedBy: [],
      comentarios: [],
      esPropia: false,
    },
    {
      id: 5,
      titulo: "Entrevista al maestro invitado de la semana",
      resumen: "Conversamos con Maestro Roshi sobre disciplina, humildad y lo que realmente forma a un gran guerrero.",
      contenido:
        "Esta semana conversamos con el Maestro Roshi sobre su filosofía de entrenamiento. Nos contó que la fuerza sin humildad es solo arrogancia, y que los mejores discípulos son los que preguntan más y hablan menos. También compartió su rutina diaria y por qué cree que el descanso mental es tan importante como el físico. Una charla llena de sabiduría para cualquier peleador en formación.",
      imagen: "https://i.pinimg.com/736x/92/ca/90/92ca903381b0a5983cae6fa1a233e658.jpg",
      fecha: "5 de agosto, 2026",
      autor: "Redacción Goku's Power Arena",
      votos: 0,
      favorito: false,
      likedBy: [],
      comentarios: [],
      esPropia: false,
    },
  ];

  const [posts, setPosts] = useLocalStorage("blogPosts", blogsIniciales);
  const [usuarioActual] = useLocalStorage("usuario", { nombre: "", correo: "" });
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [nuevaPublicacion, setNuevaPublicacion] = useState({ asunto: "", mensaje: "", imagen: "" });
  const [expandido, setExpandido] = useState(null);
  const [comentarioInputs, setComentarioInputs] = useState({});
  const perfilId = usuarioActual?.correo || usuarioActual?.nombre || "anon";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setNuevaPublicacion((prev) => ({ ...prev, [name]: value }));
  };

  const handleCrearPublicacion = (event) => {
    event.preventDefault();
    const nuevoPost = {
      id: Date.now(),
      titulo: nuevaPublicacion.asunto,
      resumen: nuevaPublicacion.mensaje,
      contenido: nuevaPublicacion.mensaje,
      imagen: nuevaPublicacion.imagen || "https://static.wikia.nocookie.net/dragonball/images/e/ed/Goku_SSJ_%28Batalla_de_los_dioses%29.jpg/revision/latest?cb=20170621224740&path-prefix=es",
      fecha: new Date().toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" }),
      autor: "Tú",
      votos: 0,
      favorito: false,
      likedBy: [],
      comentarios: [],
      esPropia: true,
    };
    setPosts([nuevoPost, ...posts]);
    setNuevaPublicacion({ asunto: "", mensaje: "", imagen: "" });
    setMostrarFormulario(false);
  };

  const toggleExpandido = (id) => {
    setExpandido((prev) => (prev === id ? null : id));
  };

  const votarPost = (id) => {
    if (!perfilId || perfilId === "anon") return;

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== id) return post;
        if ((post.likedBy || []).includes(perfilId)) return post;

        return {
          ...post,
          votos: post.votos + 1,
          likedBy: [...(post.likedBy || []), perfilId],
        };
      })
    );
  };

  const toggleFavorito = (id) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === id ? { ...post, favorito: !post.favorito } : post))
    );
  };

  const eliminarPublicacion = (id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  };

  const handleComentarioChange = (postId, campo, valor) => {
    setComentarioInputs((prev) => ({
      ...prev,
      [postId]: { ...prev[postId], [campo]: valor },
    }));
  };

  const agregarComentario = (postId) => {
    const input = comentarioInputs[postId];
    if (!input || !input.autor?.trim() || !input.texto?.trim()) return;

    const nuevoComentario = {
      id: Date.now(),
      autor: input.autor,
      texto: input.texto,
    };

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comentarios: [...post.comentarios, nuevoComentario] }
          : post
      )
    );

    setComentarioInputs((prev) => ({ ...prev, [postId]: { autor: "", texto: "" } }));
  };

  const eliminarComentario = (postId, comentarioId) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comentarios: post.comentarios.filter((c) => c.id !== comentarioId) }
          : post
      )
    );
  };

  const limpiarComentarios = (postId) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === postId ? { ...post, comentarios: [] } : post))
    );
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "6px",
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.05)",
    color: "#f8fbff",
  };

  return (
    <div className="container">
      <h1>Blog</h1>
      <p style={{ color: "#dcecff" }}>Últimas noticias, guías y resúmenes de la comunidad.</p>



      <button
        className="nav-link btn"
        onClick={() => setMostrarFormulario((prev) => !prev)}
        style={{
          background: "#ffce2fdf",
          color: "#000202",
          borderRadius: "6px",
          padding: "8px 16px",
          border: "none",
          cursor: "pointer",
          fontWeight: "bold",
          marginTop: "12px",
        }}
      >
        {mostrarFormulario ? "Cancelar" : "Crear publicación"}
      </button>

      {mostrarFormulario && (
        <form
          onSubmit={handleCrearPublicacion}
          style={{ maxWidth: "500px", marginTop: "16px", padding: "16px", borderRadius: "10px", background: "rgba(255,255,255,0.05)" }}
        >
          <label style={{ color: "#dcecff" }}>Asunto</label>
          <input type="text" name="asunto" value={nuevaPublicacion.asunto} onChange={handleChange} style={inputStyle} required />

          <label style={{ color: "#dcecff" }}>Imagen (URL, opcional)</label>
          <input type="text" name="imagen" value={nuevaPublicacion.imagen} onChange={handleChange} style={inputStyle} placeholder="https://..." />

          <label style={{ color: "#dcecff" }}>Mensaje</label>
          <textarea name="mensaje" value={nuevaPublicacion.mensaje} onChange={handleChange} style={{ ...inputStyle, minHeight: "100px", resize: "vertical" }} required />

          <button type="submit" style={{ background: "#ffcc00", color: "#50141f", borderRadius: "6px", padding: "8px 16px", border: "none", cursor: "pointer", fontWeight: "bold" }}>
            Publicar
          </button>
        </form>
      )}

      <div style={{ display: "grid", gap: "80px", marginTop: "50px" }}>
        {posts.map((post) => {
          const yaLikeo = (post.likedBy || []).includes(perfilId);

          return (
          <div
              key={post.id}
              style={{
              display: "grid",
              gridTemplateColumns: "260px 1fr",
              gap: "50px",
              padding: "16px",
              borderRadius: "10px",
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              alignItems: "start",
            }}
          >
            {/* Columna 1: Imagen */}
            <img
              src={post.imagen}
              alt={`Imagen de referencia de ${post.titulo}`}
              style={{ width: "100%", height: "380px", objectFit: "cover", borderRadius: "8px", background: "rgba(0,0,0,0.2)" }}           
            />

            {/* Columna 2: Todo el texto (Título primero) */}
            <div>
                <h3 style={{ color: "#ffcc00", margin: "0 0 8px" }}>{post.titulo}</h3>
                <p style={{ margin: "0 0 8px", color: "#dcecff" }}>{post.resumen}</p>
                <span style={{ fontSize: "0.85rem", color: "#9fc7da" }}>{post.fecha} · {post.autor}</span>

                {expandido === post.id && (
                  <p style={{ marginTop: "12px", color: "#dcecff", lineHeight: "1.6" }}>{post.contenido}</p>
                )}

                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center", marginTop: "14px" }}>
                  <button
                    onClick={() => toggleExpandido(post.id)}
                    style={{ background: "rgb(255, 253, 243)", color: "#05141f", borderRadius: "6px", padding: "6px 14px", border: "none", cursor: "pointer", fontWeight: "bold" }}
                  >
                    {expandido === post.id ? "Leer menos" : "Leer más"}
                  </button>

                  <button
                    onClick={() => votarPost(post.id)}
                    disabled={yaLikeo || !perfilId || perfilId === "anon"}
                    style={{ background: yaLikeo ? "rgba(255, 204, 0, 0.25)" : "rgba(255,255,255,0.08)", color: "#f8fbff", borderRadius: "6px", padding: "6px 14px", border: "1px solid rgba(255,255,255,0.16)", cursor: yaLikeo ? "default" : "pointer", opacity: yaLikeo ? 0.85 : 1 }}
                  >
                    {yaLikeo ? "✅ Me gusta" : "👍 Me gusta"} {post.votos}
                  </button>

                  <button
                    onClick={() => toggleFavorito(post.id)}
                    style={{
                      background: post.favorito ? "rgba(83, 212, 245, 0.94)" : "rgba(255,255,255,0.08)",
                      color: post.favorito ? "#05141f" : "#f8fbff",
                      borderRadius: "6px",
                      padding: "6px 14px",
                      border: "1px solid rgba(255,255,255,0.16)",
                      cursor: "pointer",
                      fontWeight: post.favorito ? "bold" : "normal",
                    }}
                  >
                    {post.favorito ? "★ Favorito" : "☆ Marcar favorito"}
                  </button>

                  {post.esPropia && (
                    <button
                      onClick={() => eliminarPublicacion(post.id)}
                      style={{ background: "rgba(255,107,107,0.15)", color: "#ff6b6b", borderRadius: "6px", padding: "6px 14px", border: "1px solid rgba(255,107,107,0.3)", cursor: "pointer" }}
                    >
                      Eliminar publicación
                    </button>
                  )}
                </div>

                {/* Comentarios */}
                <div style={{marginTop: "20px", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "10px" }}>
                  <h4 style={{ color: "#7eddf9", margin: "0 0 10px", fontSize: "0.95rem" }}>
                    Comentarios ({post.comentarios.length})
                  </h4>

                  {post.comentarios.length > 0 && (
                    <div style={{ display: "grid", gap: "8px", marginBottom: "12px" }}>
                      {post.comentarios.map((comentario) => (
                        <div
                          key={comentario.id}
                          style={{
                            background: "rgba(255,255,255,0.04)",
                            borderRadius: "6px",
                            padding: "8px 10px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            gap: "10px",
                          }}
                        >
                          <div>
                            <strong style={{ color: "#ffcc00", fontSize: "0.85rem" }}>{comentario.autor}</strong>
                            <p style={{ margin: "2px 0 0", color: "#dcecff", fontSize: "0.85rem" }}>{comentario.texto}</p>
                          </div>
                          <button
                            onClick={() => eliminarComentario(post.id, comentario.id)}
                            style={{ background: "none", border: "none", color: "#ff6b6b", cursor: "pointer", fontSize: "0.8rem" }}
                          >
                            Eliminar
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      value={comentarioInputs[post.id]?.autor || ""}
                      onChange={(e) => handleComentarioChange(post.id, "autor", e.target.value)}
                      style={{ ...inputStyle, marginBottom: 0 }}
                    />
                    <textarea
                      placeholder="Escribe un comentario..."
                      value={comentarioInputs[post.id]?.texto || ""}
                      onChange={(e) => handleComentarioChange(post.id, "texto", e.target.value)}
                      style={{ ...inputStyle, marginBottom: 0, minHeight: "60px", resize: "vertical" }}
                    />
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        onClick={() => agregarComentario(post.id)}
                        style={{ background: "#ffcc00", color: "#05141f", borderRadius: "6px", padding: "6px 14px", border: "none", cursor: "pointer", fontWeight: "bold" }}
                      >
                        Comentar
                      </button>
                      {post.comentarios.length > 0 && (
                        <button
                          onClick={() => limpiarComentarios(post.id)}
                          style={{ background: "rgba(255,255,255,0.08)", color: "#f8fbff", borderRadius: "6px", padding: "6px 14px", border: "1px solid rgba(255,255,255,0.16)", cursor: "pointer" }}
                        >
                          Limpiar comentarios
                        </button>
                      )}
                    </div>
                  </div>
                </div>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
}

export default Blogs;