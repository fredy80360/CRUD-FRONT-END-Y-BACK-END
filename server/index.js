const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
   host: 'localhost',
   user: 'root',
   password: '123456789',
   database: 'empleados_crud'
});

app.post('/create', (req, res) => {
   const nombre = req.body.nombre;
   const edad = req.body.edad;
   const pais = req.body.pais;
   const cargo = req.body.cargo;
   const anios = req.body.anios;

   if (!nombre || !pais || !cargo || !edad || !anios) {
      return res.status(400).send('Todos los campos son requeridos');
   }

   db.query('INSERT INTO empleados (nombre, edad, pais, cargo, anios) VALUES (?,?,?,?,?)', [nombre, edad, pais, cargo, anios], (err, result) => {
      if (err) {
         console.log(err);
         res.status(500).send(err);
      } else {
         res.send('result');
      }
   });
});
app.get('/empleados', (req, res) => {
   db.query('SELECT * FROM empleados', (err, result) => {
      if (err) {
         console.log(err);
         res.status(500).send(err);
      } else {
         res.send(result);
      }
   });
});

app.put('/update', (req, res) => {
   const id = req.body.id;
   const nombre = req.body.nombre;
   const edad = req.body.edad;
   const pais = req.body.pais;
   const cargo = req.body.cargo;
   const anios = req.body.anios;
   db.query('UPDATE empleados SET nombre=?, edad=?, pais=?, cargo=?, anios=? WHERE id=?', [nombre, edad, pais, cargo, anios, id], (err, result) => {
      if (err) {
         console.log(err);
         res.status(500).send(err);
      } else {
         res.send('result');
      }
   });
});

app.listen(3001, () => {
   console.log('Server is running on port 3001');
});

// ACTUALIZAR 
app.put('/update/:id', (req, res) => {
   const id = req.params.id;
   const nombre = req.body.nombre;
   const edad = req.body.edad;
   const pais = req.body.pais;
   const cargo = req.body.cargo;
   const anios = req.body.anios;
   db.query('UPDATE empleados SET nombre=?, edad=?, pais=?, cargo=?, anios=? WHERE id=?', [nombre, edad, pais, cargo, anios, id], (err, result) => {
      if (err) {
         console.log(err);
      } else {
         res.send('result');
      }
   });
});

app.delete('/delete/:id', (req, res) => {
   const id = req.params.id;
   db.query('DELETE FROM empleados WHERE id=?', [id], (err, result) => {
      if (err) {
         console.log(err);
         res.status(500).send(err);
      } else {
         res.send('result');
      }
   });
});