import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../style/estilo.css";

const Inicio = () => {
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
                  <a className="nav-link active" aria-current="page" href="home.html">
                    Inicio
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="catalogo.html">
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

      <main>
        {/* CATEGORÍAS */}
        <section className="categorias">
          <div className="categoria">
            <img src="/static/img/Shooters.jpg" alt="Juegos shooter" />
            <div className="tituloscat">
              <h2>SHOOTERS</h2>
              <p>
                Sumérgete en intensas batallas donde la puntería y los reflejos lo son todo.
                Demuestra tu habilidad en combates dinámicos contra jugadores de todo el mundo y vive la adrenalina de cada disparo.
              </p>
              <a href="catalogo.html" className="btn-more" aria-label="Ver más">
                Ver más
              </a>
            </div>
          </div>

          <div className="categoria">
            <img src="/static/img/Rol1.jpg" alt="Juegos de rol" />
            <div className="contenido">
              <h2>JUEGOS DE ROL</h2>
              <p>Te invitamos a que experimentes mundos exóticos en los que tu misión es encontrar la solución.</p>
              <a href="catalogo.html" className="btn-more" aria-label="Ver más">
                Ver más
              </a>
            </div>
          </div>

          <div className="categoria">
            <img src="/static/img/casual (1).jpg" alt="Videojuegos casuales" />
            <div className="contenido">
              <h2>VIDEOJUEGOS CASUALES</h2>
              <p>Una colección de juegos únicos y peculiares para que relajes tu día.</p>
              <a href="catalogo.html" className="btn-more" aria-label="Ver más">
                Ver más
              </a>
            </div>
          </div>
        </section>

        {/* RESEÑAS */}
        <section>
          <h2>Reseñas de Clientes</h2>
          <div className="reseñas">
            <div className="reseña">
              <p>⭐️⭐️⭐️⭐️⭐️</p>
              <p>"Compré un juego y llegó instantáneamente, excelente servicio."</p>
              <small>- Juan Pérez</small>
            </div>
            <div className="reseña">
              <p>⭐️⭐️⭐️⭐️</p>
              <p>"Gran variedad de títulos y precios muy buenos, recomendado."</p>
              <small>- María Gómez</small>
            </div>
            <div className="reseña">
              <p>⭐️⭐️⭐️⭐️⭐️</p>
              <p>"Me sorprendió lo rápido y fácil que fue comprar, 10/10."</p>
              <small>- Carlos Ramírez</small>
            </div>
          </div>
        </section>

        {/* QUIÉNES SOMOS */}
        <section>
          <h2>Quiénes Somos</h2>
          <p>
            En <strong>NetGames</strong> somos apasionados por los videojuegos y queremos acercar
            a cada jugador los mejores títulos al mejor precio. Nuestra misión es
            ofrecer una experiencia rápida, segura y accesible para todos los gamers.
          </p>
        </section>
      </main>
    </>
  );
};

export default Inicio;
