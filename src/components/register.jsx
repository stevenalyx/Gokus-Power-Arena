import React from "react";
import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "../localStorage/LocalStorage";

function Register({ setUsuario }) {
  const navigate = useNavigate();

  const [usuarios, setUsuarios] = useLocalStorage("usuarios", []);
  const [modo, setModo] = React.useState("registro"); // "registro" | "login"

  const [formData, setFormData] = React.useState({
    nombre: "",
    email: "",
    password: "",
  });
  const [loginData, setLoginData] = React.useState({
    email: "",
    password: "",
  });

  const [error, setError] = React.useState(null);
  const [exito, setExito] = React.useState(false);

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "6px",
    border: "1px solid rgba(255,255,255,0.15)",
    background: "rgba(255,255,255,0.05)",
    color: "#f8fbff",
  };

  const cambiarModo = (nuevoModo) => {
    setModo(nuevoModo);
    setError(null);
    setExito(false);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLoginChange = (event) => {
    const { name, value } = event.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

const isRepeatedNumberPassword = (password) => {
  return /^([0-9])\1+$/.test(password);
};

const handleRegister = (event) => {
  event.preventDefault();

  setError(null);
  setExito(false);

  if (formData.password.length < 5) {
    setError("La contraseña debe tener al menos 5 caracteres.");
    return;
  }

  if (isRepeatedNumberPassword(formData.password)) {
    setError("La contraseña no puede contener números repetidos.");
    return;
  }

  const existe = usuarios.some(
    (usuario) => usuario.email === formData.email
  );

  if (existe) {
    setError("Ya existe una cuenta con ese correo. Inicia sesión");
    return;
  }

  const nuevoUsuario = {
    nombre: formData.nombre,
    email: formData.email,
    password: formData.password,
  };

  setUsuarios([...usuarios, nuevoUsuario]);
  setUsuario({ nombre: nuevoUsuario.nombre, correo: nuevoUsuario.email });
  setExito(true);
  setFormData({
    nombre: "",
    email: "",
    password: "",
  });
  navigate("/perfil");
};

const handleLogin = (event) => {
  event.preventDefault();

  setError(null);
  setExito(false);

  const usuarioEncontrado = usuarios.find(
    (usuario) =>
      usuario.email === loginData.email &&
      usuario.password === loginData.password
  );

  if (!usuarioEncontrado) {
    setError("Correo o contraseña incorrectos");
    return;
  }

  setUsuario({
    nombre: usuarioEncontrado.nombre,
    correo: usuarioEncontrado.email,
  });

  setExito(true);
  navigate("/perfil");
};

  
  return (
    <div className="container">
      {modo === "registro" ? (
        <>
          <h1>Registro</h1>
          <p style={{ color: "#dcecff", }}>Crea tu cuenta para inscribirte en los próximos torneos.</p>

          <form onSubmit={handleRegister} style={{ maxWidth: "500px", marginTop: "20px" }}>
            <label style={{ color: "#dcecff" }}>Ingresa tu nombre de usuario</label>
            <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} style={inputStyle} required />

            <label style={{ color: "#dcecff" }}>Ingresa tu correo electrónico</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} style={inputStyle} required />

            <label style={{ color: "#dcecff" }}>Ingresa tu contraseña</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} style={inputStyle} required />

            <button
              type="submit"
              className="nav-link btn"
              style={{ background: "#f0cc03", color: "#05141f", borderRadius: "6px", padding: "10px 20px", fontWeight: "bold", border: "none", cursor: "pointer" }}
            >
              Registrarse
            </button>

            {error && <p style={{ color: "#ff6b6b", marginTop: "12px" }}>{error}</p>}
            {exito && <p style={{ color: "#7eddf9", marginTop: "12px" }}>¡Registro exitoso! Ya puedes iniciar sesión.</p>}
          </form>

          <p style={{ color: "#dcecff", marginTop: "16px" }}>
            ¿Ya tienes una cuenta?{" "}
            <button
              onClick={() => cambiarModo("login")}
              style={{ background: "none", border: "none", color: "#ffcc00", fontWeight: "bold", cursor: "pointer", padding: 0, textDecoration: "underline" }}
            >
              Inicia sesión aquí
            </button>
          </p>
        </>
      ) : (
        <>
          <h1>Iniciar sesión</h1>
          <p style={{ color: "#dcecff" }}>Ingresa tus datos para acceder a tu cuenta.</p>

          <form onSubmit={handleLogin} style={{ maxWidth: "500px", marginTop: "20px" }}>
            <label style={{ color: "#dcecff" }}>Correo electrónico</label>
            <input type="email" name="email" value={loginData.email} onChange={handleLoginChange} style={inputStyle} required />

            <label style={{ color: "#dcecff" }}>Contraseña</label>
            <input type="password" name="password" value={loginData.password} onChange={handleLoginChange} style={inputStyle} required />

            <button
              type="submit"
              className="nav-link btn"
              style={{ background: "#f0cc03", color: "#05141f", borderRadius: "6px", padding: "10px 20px", fontWeight: "bold", border: "none", cursor: "pointer" }}
            >
              Iniciar sesión
            </button>

            {error && <p style={{ color: "#ff6b6b", marginTop: "12px" }}>{error}</p>}
            {exito && <p style={{ color: "#7eddf9", marginTop: "12px" }}>¡Bienvenido de nuevo!</p>}
          </form>

          <p style={{ color: "#dcecff", marginTop: "16px" }}>
            ¿No tienes una cuenta?{" "}
            <button
              onClick={() => cambiarModo("registro")}
              style={{ background: "none", border: "none", color: "#ffcc00", fontWeight: "bold", cursor: "pointer", padding: 0, textDecoration: "underline" }}
            >
              Crea una cuenta aquí
            </button>
          </p>
        </>
      )}
    </div>
  );
}

export default Register;