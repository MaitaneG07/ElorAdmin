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
  database: 'eduelorrieta',
  port: 3307 
});

db.connect(err => {
  if (err) {
    console.error("Error conectando a MySQL:", err);
  } else {
    console.log("Conectado con éxito a la base de datos eduelorrieta");
  }
});

// LOGIN
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
  
  db.query(sql, [email, password], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length > 0) {
      res.json(result[0]); 
    } else {
      res.status(401).json({ message: "Credenciales incorrectas" });
    }
  });
});

// ESTADÍSTICAS
app.get('/api/stats', (req, res) => {
  const sql = `
    SELECT 
      (SELECT COUNT(*) FROM users WHERE tipo_id = 4) AS totalAlumnos, 
      (SELECT COUNT(*) FROM users WHERE tipo_id = 3) AS totalProfesores,
      (SELECT COUNT(*) FROM reuniones WHERE DATE(fecha) = CURDATE()) AS reunionesHoy
  `;
  
  db.query(sql, (err, results) => {
    if (err) {
      return res.json({ totalAlumnos: 0, totalProfesores: 0, reunionesHoy: 0 });
    }
    res.json(results[0]); 
  });
});

// CRUD USUARIOS
app.get('/users', (req, res) => {
  const sql = "SELECT id, email, nombre, apellidos, tipo_id, dni FROM users"; 
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

app.get('/users/:id', (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM users WHERE id = ?";
  
  db.query(sql, [id], (err, results) => {
    if (err) {
      console.error("Error al obtener usuario:", err);
      return res.status(500).json({ error: "Error en el servidor" });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    
    res.json(results[0]);
  });
});

app.post('/users', (req, res) => {
  const { nombre, apellidos, email, tipo_id, password } = req.body;
  const sql = "INSERT INTO users (nombre, apellidos, email, tipo_id, password, username) VALUES (?, ?, ?, ?, ?, ?)";
  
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




app.delete('/users/:id', (req, res) => {
  const sql = "DELETE FROM users WHERE id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Usuario eliminado" });
  });
});

// ============================================
// ENDPOINTS DE REUNIONES (NOMBRES CORRECTOS)
// ============================================

// GET - Obtener reuniones de un profesor o alumno
app.get('/api/reuniones/profesor/:id', (req, res) => {
  const { id } = req.params;
  
  const sql = `
    SELECT 
      r.id_reunion as id,
      r.fecha,
      r.estado,
      r.asunto as observaciones,
      r.profesor_id,
      r.alumno_id,
      a.nombre AS nombre_alumno, 
      a.apellidos AS apellidos_alumno,
      p.nombre AS nombre_profesor,
      p.apellidos AS apellidos_profesor
    FROM reuniones r
    LEFT JOIN users a ON r.alumno_id = a.id
    LEFT JOIN users p ON r.profesor_id = p.id
    WHERE r.profesor_id = ? OR r.alumno_id = ?
    ORDER BY r.fecha DESC
  `;

  db.query(sql, [id, id], (err, result) => {
    if (err) {
      console.error("Error al obtener reuniones:", err);
      return res.status(500).json({ error: err.message });
    }
    
    // Procesamos las fechas para separar fecha y hora
    const reuniones = result.map(r => ({
      ...r,
      hora: r.fecha ? new Date(r.fecha).toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }) : null
    }));
    
    res.json(reuniones);
  });
});

// POST - Crear nueva reunión
app.post('/api/reuniones', (req, res) => {
  const { profesor_id, alumno_id, fecha, hora, observaciones, estado } = req.body;
  
  // Combinamos fecha y hora en un datetime
  const fechaHoraCompleta = `${fecha} ${hora}:00`;
  
  const sql = `
    INSERT INTO reuniones (profesor_id, alumno_id, fecha, asunto, estado)
    VALUES (?, ?, ?, ?, ?)
  `;
  
  db.query(sql, [
    profesor_id, 
    alumno_id, 
    fechaHoraCompleta,
    observaciones || '', 
    estado || 'pendiente'
  ], (err, result) => {
    if (err) {
      console.error("Error al crear reunión:", err);
      return res.status(500).json({ 
        success: false, 
        message: 'Error al crear la reunión',
        error: err.message 
      });
    }
    
    res.status(201).json({
      success: true,
      message: 'Reunión creada correctamente',
      id: result.insertId
    });
  });
});

// ============================================
// ENDPOINT DE HORARIOS
// ============================================

app.get('/api/horarios/:profe_id', (req, res) => {
  const { profe_id } = req.params;
  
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

// GET - Obtener horarios de un alumno (AÑADIR después del endpoint de horarios del profesor)
app.get('/api/horarios/alumno/:id', (req, res) => {
  const { id } = req.params;
  
  // Primero obtenemos el ciclo del alumno desde matriculaciones
  const sqlCiclo = `
    SELECT ciclo_id, curso 
    FROM matriculaciones 
    WHERE alum_id = ? 
    LIMIT 1
  `;
  
  db.query(sqlCiclo, [id], (err, matriculas) => {
    if (err) {
      console.error("Error al obtener matriculación:", err);
      return res.status(500).json(err);
    }
    
    if (matriculas.length === 0) {
      return res.json([]); // No tiene matriculación, devolvemos array vacío
    }
    
    const { ciclo_id, curso } = matriculas[0];
    
    // Ahora obtenemos todos los horarios de ese ciclo y curso
    const sqlHorarios = `
      SELECT h.id, h.dia, h.hora, m.nombre AS nombre_modulo, h.aula, h.observaciones,
             u.nombre AS nombre_profesor, u.apellidos AS apellidos_profesor
      FROM horarios h
      JOIN modulos m ON h.modulo_id = m.id
      JOIN users u ON h.profe_id = u.id
      WHERE m.ciclo_id = ? AND m.curso = ?
      ORDER BY FIELD(h.dia, 'LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES'), h.hora
    `;
    
    db.query(sqlHorarios, [ciclo_id, curso], (err, results) => {
      if (err) {
        console.error("Error al obtener horarios del alumno:", err);
        return res.status(500).json(err);
      }
      res.json(results);
    });
  });
});

app.listen(3000, () => console.log("Servidor Node.js corriendo en el puerto 3000"));