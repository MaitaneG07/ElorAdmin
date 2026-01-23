const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a la base de datos eduelorrieta
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', 
  database: 'eduelorrieta', // Nombre corregido según tus capturas
  port: 3307 
});

db.connect(err => {
  if (err) {
    console.error("Error conectando a MySQL:", err);
  } else {
    console.log("Conectado con éxito a la base de datos eduelorrieta");
  }
});

// LOGIN: Devuelve los datos del usuario para el localStorage
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
  
  db.query(sql, [email, password], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length > 0) {
      // Devolvemos el objeto del usuario, no el array
      res.json(result[0]); 
    } else {
      res.status(401).json({ message: "Credenciales incorrectas" });
    }
  });
});

// ESTADÍSTICAS REALES: Para las tarjetas del Home
app.get('/api/stats', (req, res) => {
  // Nota: Asegúrate de tener las tablas 'alumnos', 'profesores' y 'reuniones' creadas
  const sql = `
    SELECT 
      (SELECT COUNT(*) FROM alumnos) AS totalAlumnos, 
      (SELECT COUNT(*) FROM profesores) AS totalProfesores,
      (SELECT COUNT(*) FROM reuniones WHERE fecha = CURDATE()) AS reunionesHoy
  `;
  
  db.query(sql, (err, results) => {
    if (err) {
      // Si las tablas no existen todavía, devolvemos valores por defecto para no romper el Home
      return res.json({ totalAlumnos: 0, totalProfesores: 0, reunionesHoy: 0 });
    }
    res.json(results[0]); 
  });
});

// CRUD: OBTENER USUARIOS (Para la tabla de God)
app.get('/users', (req, res) => {
  // Traemos los campos que muestra tu phpMyAdmin
  const sql = "SELECT id, email, nombre, apellidos, tipo_id FROM users"; 
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// CRUD: CREAR USUARIO (Desde el formulario del Home)
app.post('/users', (req, res) => {
  // Recibimos los datos del nuevoAdmin incluyendo tipo_id y apellidos
  const { nombre, apellidos, email, tipo_id, password } = req.body;
  
  // SQL que incluye todas las columnas necesarias de tu DB
  const sql = "INSERT INTO users (nombre, apellidos, email, tipo_id, password, username) VALUES (?, ?, ?, ?, ?, ?)";
  
  // Usamos el email como username por defecto
  db.query(sql, [nombre, apellidos, email, tipo_id, password, email], (err, result) => {
    if (err) {
      console.error("Error al insertar en MySQL:", err);
      return res.status(500).json({ error: "Error al guardar en la base de datos" });
    }
    res.json({ message: "Usuario creado con éxito", id: result.insertId });
  });
});

app.put('/users/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, apellidos, email, tipo_id } = req.body;
  
  // SQL para actualizar los datos del usuario por su ID
  const sql = "UPDATE users SET nombre = ?, apellidos = ?, email = ?, tipo_id = ? WHERE id = ?";
  
  db.query(sql, [nombre, apellidos, email, tipo_id, id], (err, result) => {
    if (err) {
      console.error("Error al actualizar en MySQL:", err);
      return res.status(500).json({ error: "Error en el servidor" });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    
    res.json({ message: "Usuario actualizado con éxito" });
  });
});


// CRUD: BORRAR USUARIO (Con protección para el God en el Frontend)
app.delete('/users/:id', (req, res) => {
  const sql = "DELETE FROM users WHERE id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Usuario eliminado" });
  });
});

app.get('/api/reuniones/profe_id', (req, res) => {
  const { profe_id } = req.params;
  const sql = `
    SELECT 
      r.id_reunion, 
      r.fecha, 
      
      r.estado, 
      
      u.nombre AS nombre_alumno, 
      u.apellidos AS apellidos_alumno
    FROM reuniones r
    LEFT JOIN users u ON r.alumno_id = u.id
    WHERE r.profesor_id = ?
    ORDER BY r.fecha ASC
  `;

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

app.get('/api/horarios/:profe_id', (req, res) => {
  const { profe_id } = req.params;
  
  // Usamos 'profe_id' y 'dia' como indica tu SQL
  const sql = `
    SELECT h.id, h.dia, h.hora, m.nombre AS nombre_modulo, h.aula, h.observaciones
    FROM horarios h
    JOIN modulos m ON h.modulo_id = m.id
    WHERE h.profe_id = ?
    ORDER BY FIELD(h.dia, 'LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES'), h.hora
  `;

  db.query(sql, [profe_id], (err, results) => {
    if (err) {
      console.error("Error en la consulta:", err);
      return res.status(500).json(err);
    }
    res.json(results);
  });
});

app.listen(3000, () => console.log("Servidor Node.js corriendo en el puerto 3000"));