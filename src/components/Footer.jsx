export default function Footer() {
  return (
    <>
      <aside aria-label="Ayuda de AMAC">
        <a className="ayuda" href="#contacto-amac">
          ¿Necesita ayuda? Ver contacto de AMAC
        </a>
      </aside>

      <footer className="pie contenedor">
        <p>AMAC · Empleo para personas de 60 años y más</p>
        <p>Monterrey y su zona metropolitana, Nuevo León</p>
        <div id="contacto-amac">
          <p>
            <strong>Ayuda de AMAC</strong>
          </p>
        </div>
      </footer>
    </>
  );
}