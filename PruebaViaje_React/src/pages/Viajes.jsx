import { useEffect, useState } from "react";

export default function Viajes() {
  const [carroId, setCarroId] = useState("");
  const [ciudadOrigen, setCiudadOrigen] = useState("");
  const [ciudadDestino, setCiudadDestino] = useState("");
  const [tiempoHoras, setTiempoHoras] = useState("");
  const [fecha, setFecha] = useState("");

  const [carros, setCarros] = useState([]);
  const [ciudades, setCiudades] = useState([]);

  const [buscarPlaca, setBuscarPlaca] = useState("");
  const [viajesEncontrados, setViajesEncontrados] = useState([]);

  const cargarDatos = async () => {
    const c1 = await fetch("http://localhost:8000/api/carro/");
    setCarros(await c1.json());

    const c2 = await fetch("http://localhost:8000/api/ciudad/");
    setCiudades(await c2.json());
  };

  const crearViaje = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:8000/api/viaje/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        carro: carroId,
        ciudad_origen: ciudadOrigen,
        ciudad_destino: ciudadDestino,
        tiempo_horas: tiempoHoras,
        fecha,
      }),
    });

    alert("Viaje creado exitosamente ");
  };

  const buscar = async () => {
    const res = await fetch(`http://localhost:8000/api/viaje/?placa=${buscarPlaca}`);
    setViajesEncontrados(await res.json());
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.titulo}>Registrar Viaje</h2>

      {/* FORMULARIO CREAR VIAJE */}
      <form onSubmit={crearViaje} style={styles.form}>
        <select style={styles.input} value={carroId} onChange={(e) => setCarroId(e.target.value)}>
          <option value="">Seleccione un carro</option>
          {carros.map((c) => (
            <option key={c.id} value={c.id}>{c.placa}</option>
          ))}
        </select>

        <select style={styles.input} value={ciudadOrigen} onChange={(e) => setCiudadOrigen(e.target.value)}>
          <option value="">Ciudad Origen</option>
          {ciudades.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>

        <select style={styles.input} value={ciudadDestino} onChange={(e) => setCiudadDestino(e.target.value)}>
          <option value="">Ciudad Destino</option>
          {ciudades.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>

        <input
          style={styles.input}
          type="number"
          placeholder="Tiempo en Horas"
          value={tiempoHoras}
          onChange={(e) => setTiempoHoras(e.target.value)}
        />

        <input
          style={styles.input}
          type="date"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
        />

        <button style={styles.button}>Guardar Viaje</button>
      </form>

      <hr style={{ margin: "30px 0" }} />

      {/* BUSCAR */}
      <h2 style={styles.titulo}>Buscar Viajes por Placa</h2>

      <div style={styles.buscarBox}>
        <input
          style={styles.input}
          placeholder="Placa del carro"
          value={buscarPlaca}
          onChange={(e) => setBuscarPlaca(e.target.value)}
        />
        <button style={styles.button} onClick={buscar}>
          Buscar
        </button>
      </div>

      {/* RESULTADOS */}
      <ul style={styles.lista}>
        {viajesEncontrados.map((v) => (
          <li key={v.id} style={styles.item}>
            <h1>{v.carro.placa}</h1> → {v.ciudad_origen.nombre} hasta {v.ciudad_destino.nombre} ({v.tiempo_horas}h)
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    padding: 30,
    maxWidth: 700,
    margin: "auto",
    fontFamily: "Arial",
  },
  titulo: {
    textAlign: "center",
    marginBottom: 25,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    background: "#f7f7f7",
    padding: 20,
    borderRadius: 10,
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  input: {
    padding: 12,
    borderRadius: 6,
    border: "1px solid #aaa",
    fontSize: 15,
  },
  button: {
    padding: 12,
    background: "#2E7D32",
    color: "white",
    borderRadius: 6,
    border: "none",
    fontSize: 16,
    cursor: "pointer",
  },
  buscarBox: {
    display: "flex",
    gap: 10,
  },
  lista: {
    marginTop: 20,
    listStyle: "none",
    padding: 0,
  },
  item: {
    background: "#fff",
    padding: 12,
    marginBottom: 10,
    borderRadius: 6,
    boxShadow: "0 0 5px rgba(0,0,0,0.1)",
  },
};
