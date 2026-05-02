const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

app.post("/registros", async (req, res) => {
  const { nombre, descripcion } = req.body;

  try {
    const resultado = await pool.query(
      "INSERT INTO registros (nombre, descripcion) VALUES ($1, $2) RETURNING *",
      [nombre, descripcion]
    );

    res.json(resultado.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al guardar datos" });
  }
});

app.get("/registros", async (req, res) => {
  try {
    const resultado = await pool.query("SELECT * FROM registros ORDER BY id DESC");
    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al consultar datos" });
  }
});

app.listen(PORT, () => {
  console.log("Servidor funcionando en el puerto " + PORT);
});