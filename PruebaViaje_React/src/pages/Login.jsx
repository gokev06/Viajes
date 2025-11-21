import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [nombre, setNombre] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const navigate = useNavigate(); // ← necesario para redirigir

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8000/api/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nombre, password }),
      });

      if (response.status === 200) {
        setMensaje(" Login exitoso");

        // 🔥 Redirigir después de 1 segundo
        setTimeout(() => {
          navigate("/carros");
        }, 1000);

      } else if (response.status === 400 || response.status === 401) {
        setMensaje(" Usuario o contraseña incorrectos");
      } else {
        setMensaje(" Error desconocido en el servidor");
      }
    } catch (error) {
      setMensaje("Error de conexión con el servidor");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Iniciar Sesión</h2>

      <form onSubmit={handleLogin} style={styles.form}>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Entrar
        </button>
      </form>

      {mensaje && <p style={styles.message}>{mensaje}</p>}
    </div>
  );
}

// Estilos simples sin CSS externo
const styles = {
  container: {
    maxWidth: "350px",
    margin: "80px auto",
    padding: "25px",
    borderRadius: "8px",
    background: "#f4f4f4",
    textAlign: "center",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: "20px",
    fontSize: "22px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    fontSize: "16px",
    background: "#388E3C",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  message: {
    marginTop: "15px",
    fontWeight: "bold",
  },
};
