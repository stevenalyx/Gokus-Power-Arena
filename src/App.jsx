import './App.css'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import Blogs from './components/blogs.jsx'
import Torneos from './components/torneos.jsx'
import Galery from './components/galery.jsx'
import Register from './components/register.jsx'
import Contacto from './components/contacto.jsx'
import Informacion from './components/informacion.jsx'
import Home from './components/home.jsx'
import PieDePagina from './components/PieDePagina.jsx'
import Perfil from './components/perfil.jsx'
import { useLocalStorage } from './localStorage/LocalStorage'
import ReservaForm from "./components/ReservaForm.jsx";





function Navbar({ usuario, setUsuario }) {
  const getNavClass = ({ isActive }) =>
    `nav-link btn ${isActive ? 'active' : ''}`;


  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className='container'>
        <NavLink className="navbar-brand" to="/">
          Goku's Power Arena
        </NavLink>
        <div className="navbar-nav">
          <NavLink className={getNavClass} to="/">Inicio</NavLink>
          <NavLink className={getNavClass} to="/torneos">Torneos</NavLink>
          <NavLink className={getNavClass} to="/blogs">Blog</NavLink>
          <NavLink className={getNavClass} to="/contacto">Contacto</NavLink>
          <NavLink className={getNavClass} to="/informacion">Información</NavLink>
          <NavLink className={getNavClass} to="/galeria">Galería</NavLink>

          {usuario?.nombre ? (
            <NavLink className={getNavClass} to="/perfil">
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "#ffcc00",
                  color: "#05141f",
                  fontWeight: "bold",
                }}
              >
                {usuario.nombre.charAt(0).toUpperCase()}
              </span>
            </NavLink>
          ) : (
            <NavLink className={getNavClass} to="/register">
              Login/Registro
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}

function App() {
  const [usuario, setUsuario] = useLocalStorage("usuario", {
    nombre: "",
    correo: "",
  });


  
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar usuario={usuario} />
        <Routes>
          <Route path="/perfil" element={<Perfil usuario={usuario} setUsuario={setUsuario} />} />
          <Route path="/" element={<Home />} />
          <Route path="/torneos" element={<Torneos />} />
          <Route path="/torneos" element={<Torneos usuario={usuario} />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/register" element={<Register setUsuario={setUsuario} />} />
          <Route path="/informacion" element={<Informacion />} />
          <Route path="/galeria" element={<Galery />} />
          <Route path="/galery" element={<Galery />} />
          <Route path="/perfil" element={<Perfil usuario={usuario} setUsuario={setUsuario} />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <PieDePagina />
      </div>
    </BrowserRouter>
  )
}

export default App;