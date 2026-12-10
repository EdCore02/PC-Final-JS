import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [universidades, setUniversidades] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const obtenerUniversidades = async () => {

        try {
            setCargando(true);
            setError("");

            
            const respuesta = await fetch(
              "/api/search?country=Peru"
            );

            if (!respuesta.ok) {
                throw new Error(
                    `Error del servidor: ${respuesta.status}`
                );
            }

            const datos = await respuesta.json();

            if (!Array.isArray(datos)) {
                throw new Error("La respuesta no es una lista válida");
            }

            setUniversidades(datos);

        } catch (err) {

            console.error("Detalle del error:", err);

            setError(
                "No se pudieron cargar las universidades: " + err.message
            );

        } finally {

            setCargando(false);

        }

    };

    obtenerUniversidades();

}, []);

  const universidadesFiltradas = universidades.filter((uni) =>
    uni.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (

    <div className="contenedor">

      <h1>Buscador de Universidades del Perú</h1>

      <input
        type="text"
        placeholder="Escriba el nombre de una universidad..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {/* Mensaje de carga */}
      {cargando && <p className="cargando">Cargando...</p>}

      {/* Mensaje de error */}
      {error && <p className="error">{error}</p>}

      {/* Lista de universidades */}
      {!cargando && !error && (

        <div className="lista">

          <h3>
            Universidades encontradas: {universidadesFiltradas.length}
          </h3>

          {universidadesFiltradas.length > 0 ? (

            universidadesFiltradas.map((uni, index) => (

              <div
                className="universidad"
                key={`${uni.name}-${uni.domains?.[0] || index}`}
              >

                <h3>{uni.name}</h3>

                <p><strong>País:</strong> {uni.country}</p>

                <p>
                  <strong>Dominio:</strong>{" "}
                  {uni.domains.join(", ")}
                </p>

                <p>
                  <strong>Página web:</strong>{" "}
                  {uni.web_pages.map((web) => (
                    <a
                      key={web}
                      href={web}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {web}
                    </a>
                  ))}
                </p>

              </div>

            ))

          ) : (

            <p>No se encontraron universidades.</p>

          )}

        </div>

      )}

    </div>

  );
}

export default App;
