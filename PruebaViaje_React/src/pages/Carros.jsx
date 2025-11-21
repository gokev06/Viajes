import { useEffect, useState } from "react";

export default function Carros() {
  const [carros, setCarros] = useState([]);
  const [placa, setPlaca] = useState("");
  const [color, setColor] = useState("");
  const [fechaIngreso, setFechaIngreso] = useState("");
  const [mensaje, setMensaje] = useState("");

  const cargarCarros = async () => {
    const res = await fetch("http://localhost:8000/api/carro/");
    const data = await res.json();
    setCarros(data);
  };

  const crearCarro = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:8000/api/carro/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        placa,
        color,
        fecha_ingreso: fechaIngreso,
      }),
    });

    if (res.ok) {
      setMensaje(" Carro creado correctamente");
      cargarCarros();
      setPlaca("");
      setColor("");
      setFechaIngreso("");
    } else {
      setMensaje(" Error al crear carro");
    }
  };

  useEffect(() => {
    cargarCarros();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.titulo}>Lista de Carros</h2>

      {/* TABLA */}
      <table style={styles.tabla}>
        <thead>
          <tr>
            <th style={styles.th}>Placa</th>
            <th style={styles.th}>Color</th>
            <th style={styles.th}>Fecha Ingreso</th>
          </tr>
        </thead>
        <tbody>
          {carros.map((c) => (
            <tr key={c.id}>
              <td style={styles.td}>{c.placa}</td>
              <td style={styles.td}>{c.color}</td>
              <td style={styles.td}>{c.fecha_ingreso}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={styles.subtitulo}>Registrar Carro</h3>

      {/* FORMULARIO */}
      <form onSubmit={crearCarro} style={styles.form}>
        <input
          placeholder="Placa"
          value={placa}
          onChange={(e) => setPlaca(e.target.value)}
          style={styles.input}
        />
        <input
          placeholder="Color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          style={styles.input}
        />
        <input
          type="date"
          value={fechaIngreso}
          onChange={(e) => setFechaIngreso(e.target.value)}
          style={styles.input}
        />

        <button style={styles.button}>Guardar</button>
      </form>

      {mensaje && <p style={styles.mensaje}>{mensaje}</p>}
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
    marginBottom: 20,
  },
  tabla: {
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: 25,
    background: "#fff",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  th: {
    background: "#4CAF50",
    color: "#fff",
    padding: 10,
    borderBottom: "2px solid #388E3C",
  },
  td: {
    padding: 12,
    borderBottom: "1px solid #ddd",
    textAlign: "center",
  },
  subtitulo: {
    marginTop: 30,
    marginBottom: 10,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    maxWidth: 300,
  },
  input: {
    padding: 10,
    fontSize: 16,
    borderRadius: 6,
    border: "1px solid #aaa",
  },
  button: {
    padding: 12,
    fontSize: 16,
    background: "#1976D2",
    color: "white",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  mensaje: {
    marginTop: 15,
    fontWeight: "bold",
    color: "#d32f2f",
  },
};
