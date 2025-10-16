import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../style/estilo.css";

const juegos = [
  {
    titulo: "Red Dead Redemption 2",
    precio: 9990,
    imagen: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg?t=1720558643",
  },
  {
    titulo: "Cyberpunk 2077",
    precio: 29990,
    imagen: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
  },
  {
    titulo: "GTA V",
    precio: 19990,
    imagen: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg",
  },
  {
    titulo: "Elden Ring",
    precio: 39990,
    imagen: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg?t=1748630546",
  },
];

const Catalogo = () => {
  const comprarJuego = (titulo, precio) => {
    alert(`Has comprado ${titulo} por $${precio.toLocaleString()}`);
  };

  return (
    <>
      <header>
        <nav className="navbar" style={{ backgroundColor: "#60177e" }} data-bs-theme="light">
          <div className="container-fluid">
            <a className="navbar-brand" href="#">
              NetGames
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <a className="nav-link" href="index.html">
                    Inicio
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="catalogo.html">
                    Catálogo
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="perfil.html">
                    Perfil
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="login.html">
                    Login
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="register.html">
                    Register
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      <main className="container my-4">
        <h2 className="text-center mb-4">Catálogo de Juegos</h2>
        <div className="row g-4 catalogo">
          {juegos.map((juego, index) => (
            <div className="col-md-3" key={index}>
              <div className="card juego h-100">
                <img src={juego.imagen} className="card-img-top" alt={juego.titulo} />
                <div className="card-body text-center">
                  <h5 className="card-title">{juego.titulo}</h5>
                  <p className="precio">${juego.precio.toLocaleString()}</p>
                  <button className="btn btn-primary" onClick={() => comprarJuego(juego.titulo, juego.precio)}>
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default Catalogo;
