# 🚀 CRUD Full Stack - Aplicación Web Completa

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-v14+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-v17+-blue.svg)](https://reactjs.org/)
[![Status](https://img.shields.io/badge/Status-Active-brightgreen.svg)](#)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

> Una aplicación web completa con arquitectura Full Stack, combinando un frontend moderno con React y un backend robusto con Node.js/Express. Gestión completa de datos con operaciones CRUD implementadas de manera profesional.

---

## 📋 Tabla de Contenidos

- [Características Principales](#características-principales)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
  - [Backend](#instalación-del-backend)
  - [Frontend](#instalación-del-frontend)
- [Configuración del Entorno](#configuración-del-entorno)
- [Uso](#uso)
  - [Iniciar la Aplicación](#iniciar-la-aplicación)
  - [Ejemplos de Código](#ejemplos-de-código)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [API Endpoints](#api-endpoints)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Contribuciones](#contribuciones)
- [Licencia](#licencia)
- [Agradecimientos](#agradecimientos)

---

## ✨ Características Principales

✅ **CRUD Completo**: Operaciones Create, Read, Update y Delete totalmente funcionales

✅ **Frontend Responsivo**: Interfaz moderna construida con React, optimizada para dispositivos móviles y desktop

✅ **Backend Robusto**: API REST desarrollada con Node.js y Express, con mejor manejo de errores

✅ **Base de Datos Integrada**: Persistencia de datos eficiente y segura

✅ **Diseño Modular**: Código limpio, escalable y fácil de mantener

✅ **Validación de Datos**: Validación en cliente y servidor para máxima seguridad

✅ **Documentación Completa**: Código bien documentado con ejemplos de uso

---

## 📋 Requisitos Previos

Asegúrate de tener instalados los siguientes requisitos antes de comenzar:

- **Node.js**: v14.0.0 o superior ([Descargar](https://nodejs.org/))
- **npm**: v6.0.0 o superior (incluido con Node.js)
- **Git**: Para clonar el repositorio ([Descargar](https://git-scm.com/))
- **Editor de Código**: Visual Studio Code o similar (opcional pero recomendado)

---

## 🔧 Instalación

### 1️⃣ Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/nombre-del-repo.git
cd nombre-del-repo
```

### 2️⃣ Instalación del Backend

```bash
# Navegar a la carpeta del servidor
cd server

# Instalar dependencias
npm install

# Configurar variables de entorno (ver sección siguiente)
# Crear archivo .env si es necesario

# Iniciar el servidor
npm start
```

El servidor estará disponible en `http://localhost:5000` (o el puerto configurado)

### 3️⃣ Instalación del Frontend

```bash
# En otra terminal, navegar a la carpeta del cliente
cd client

# Instalar dependencias
npm install

# Iniciar la aplicación React
npm start
```

La aplicación se abrirá automáticamente en `http://localhost:3000`

---

## ⚙️ Configuración del Entorno

### Variables de Entorno - Backend

Crea un archivo `.env` en la carpeta `server/`:

```env
# Puerto del servidor
PORT=5000

# Configuración de Base de Datos
DB_HOST=localhost
DB_PORT=5432
DB_NAME=crud_database
DB_USER=usuario
DB_PASSWORD=contraseña

# Entorno
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:3000
```

### Variables de Entorno - Frontend

Crea un archivo `.env` en la carpeta `client/`:

```env
# URL del servidor API
REACT_APP_API_URL=http://localhost:5000/api

# Entorno
REACT_APP_ENV=development
```

---

## 💻 Uso

### Iniciar la Aplicación

**Opción 1: Terminales Separadas**

Terminal 1 - Backend:
```bash
cd server
npm start
```

Terminal 2 - Frontend:
```bash
cd client
npm start
```

**Opción 2: Desde la Raíz (si está configurado)**
```bash
npm run dev
```

### 📝 Ejemplos de Código

#### Ejemplo 1: Obtener Todos los Elementos (GET)

```javascript
// Frontend - React
import { useState, useEffect } from 'react';

function ListadoElementos() {
  const [elementos, setElementos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerElementos = async () => {
      try {
        const respuesta = await fetch(
          `${process.env.REACT_APP_API_URL}/elementos`
        );
        if (!respuesta.ok) throw new Error('Error al obtener elementos');
        
        const datos = await respuesta.json();
        setElementos(datos);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    obtenerElementos();
  }, []);

  if (cargando) return <p>Cargando...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {elementos.map((elem) => (
        <li key={elem.id}>{elem.nombre}</li>
      ))}
    </ul>
  );
}

export default ListadoElementos;
```

```javascript
// Backend - Node.js/Express
app.get('/api/elementos', async (req, res) => {
  try {
    // Consulta a la base de datos
    const resultado = await db.query(
      'SELECT * FROM elementos ORDER BY id DESC'
    );
    
    res.status(200).json(resultado.rows);
  } catch (error) {
    console.error('Error en GET /elementos:', error);
    res.status(500).json({ 
      error: 'Error al obtener elementos',
      detalles: error.message 
    });
  }
});
```

#### Ejemplo 2: Crear un Nuevo Elemento (POST)

```javascript
// Frontend - React
import { useState } from 'react';

function FormularioCrear() {
  const [formData, setFormData] = useState({ nombre: '', descripcion: '' });
  const [cargando, setCargando] = useState(false);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setCargando(true);

    try {
      const respuesta = await fetch(
        `${process.env.REACT_APP_API_URL}/elementos`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }
      );

      if (!respuesta.ok) throw new Error('Error al crear elemento');
      
      alert('Elemento creado exitosamente');
      setFormData({ nombre: '', descripcion: '' });
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <form onSubmit={manejarEnvio}>
      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={formData.nombre}
        onChange={manejarCambio}
        required
      />
      <textarea
        name="descripcion"
        placeholder="Descripción"
        value={formData.descripcion}
        onChange={manejarCambio}
      />
      <button type="submit" disabled={cargando}>
        {cargando ? 'Creando...' : 'Crear Elemento'}
      </button>
    </form>
  );
}

export default FormularioCrear;
```

```javascript
// Backend - Node.js/Express
app.post('/api/elementos', async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    // Validación
    if (!nombre || nombre.trim() === '') {
      return res.status(400).json({ 
        error: 'El nombre es requerido' 
      });
    }

    // Insertar en la base de datos
    const resultado = await db.query(
      'INSERT INTO elementos (nombre, descripcion) VALUES ($1, $2) RETURNING *',
      [nombre, descripcion]
    );

    res.status(201).json({
      mensaje: 'Elemento creado exitosamente',
      elemento: resultado.rows[0],
    });
  } catch (error) {
    console.error('Error en POST /elementos:', error);
    res.status(500).json({ 
      error: 'Error al crear elemento',
      detalles: error.message 
    });
  }
});
```

#### Ejemplo 3: Actualizar un Elemento (PUT)

```javascript
// Backend - Node.js/Express
app.put('/api/elementos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;

    const resultado = await db.query(
      'UPDATE elementos SET nombre = $1, descripcion = $2 WHERE id = $3 RETURNING *',
      [nombre, descripcion, id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Elemento no encontrado' });
    }

    res.status(200).json({
      mensaje: 'Elemento actualizado exitosamente',
      elemento: resultado.rows[0],
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

#### Ejemplo 4: Eliminar un Elemento (DELETE)

```javascript
// Backend - Node.js/Express
app.delete('/api/elementos/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const resultado = await db.query(
      'DELETE FROM elementos WHERE id = $1 RETURNING *',
      [id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ error: 'Elemento no encontrado' });
    }

    res.status(200).json({
      mensaje: 'Elemento eliminado exitosamente',
      elementoEliminado: resultado.rows[0],
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

---

## 📁 Estructura del Proyecto

```
CRUD-FRONT-END-Y-BACK-END/
├── client/                          # Aplicación Frontend (React)
│   ├── public/
│   │   ├── index.html              # Archivo HTML principal
│   │   └── manifest.json           # Configuración PWA
│   ├── src/
│   │   ├── components/             # Componentes React
│   │   ├── pages/                  # Páginas principales
│   │   ├── App.js                  # Componente principal
│   │   ├── App.css                 # Estilos globales
│   │   └── index.js                # Punto de entrada
│   ├── package.json
│   └── README.md
│
├── server/                          # Aplicación Backend (Node.js/Express)
│   ├── routes/                     # Rutas de la API
│   ├── controllers/                # Lógica de negocio
│   ├── models/                     # Modelos de datos
│   ├── middleware/                 # Middleware personalizado
│   ├── config/                     # Configuraciones
│   ├── index.js                    # Punto de entrada del servidor
│   ├── package.json
│   └── .env                        # Variables de entorno
│
└── README.md                        # Este archivo
```

---

## 🔌 API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|------------|
| `GET` | `/api/elementos` | Obtener todos los elementos |
| `GET` | `/api/elementos/:id` | Obtener un elemento específico |
| `POST` | `/api/elementos` | Crear un nuevo elemento |
| `PUT` | `/api/elementos/:id` | Actualizar un elemento existente |
| `DELETE` | `/api/elementos/:id` | Eliminar un elemento |

### Ejemplo de Solicitud

```bash
# GET
curl -X GET http://localhost:5000/api/elementos

# POST
curl -X POST http://localhost:5000/api/elementos \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Nuevo Item","descripcion":"Descripción del item"}'

# PUT
curl -X PUT http://localhost:5000/api/elementos/1 \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Item Actualizado","descripcion":"Nueva descripción"}'

# DELETE
curl -X DELETE http://localhost:5000/api/elementos/1
```

---

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React** - Librería para construir interfaces de usuario
- **CSS3** - Estilos y diseño responsivo
- **Fetch API** - Comunicación con el backend
- **JavaScript ES6+** - Lenguaje de programación

### Backend
- **Node.js** - Entorno de ejecución JavaScript
- **Express.js** - Framework web minimalista
- **PostgreSQL/MongoDB** - Base de datos (según configuración)
- **Middleware** - Manejo de solicitudes y respuestas

### Herramientas Adicionales
- **npm** - Gestor de paquetes
- **Git** - Control de versiones
- **Nodemon** - Recarga automática durante desarrollo

---

## 📸 Capturas de Pantalla y Demostraciones

### Pantalla Principal
![Interfaz Principal](./docs/images/screenshot-main.png)
> *Pantalla de inicio de la aplicación con listado de elementos*

### Formulario de Creación
![Formulario](./docs/images/screenshot-form.png)
> *Formulario para crear nuevos elementos*

### Demostración en Acción
![Demostración GIF](./docs/images/demo.gif)
> *Animación mostrando las operaciones CRUD en tiempo real*

**Nota:** Reemplaza las rutas anteriores con las ubicaciones reales de tus imágenes y GIFs de demostración.

---

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Por favor, sigue estos pasos:

1. **Fork** el repositorio
2. **Crea** una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. **Push** a la rama (`git push origin feature/AmazingFeature`)
5. **Abre** un Pull Request

Por favor, asegúrate de que tu código siga las convenciones del proyecto y que incluya pruebas donde sea aplicable.

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más detalles.

```
MIT License

Copyright (c) 2026 Tu Nombre o Nombre del Equipo

Se concede permiso, gratuitamente, a cualquier persona que obtenga una copia
de este software y archivos de documentación asociados (el "Software"), para
tratar el Software sin restricción...
```

---

## 🙏 Agradecimientos

Queremos expresar nuestros agradecimientos a:

- **[React](https://reactjs.org/)** - Por proporcionar una librería excelente para construir interfaces
- **[Express.js](https://expressjs.com/)** - Por el framework web minimalista y flexible
- **[Node.js](https://nodejs.org/)** - Por el entorno de ejecución JavaScript del lado del servidor
- **[La Comunidad Open Source](https://opensource.org/)** - Por inspiración y contribuciones constantes
- **[Shields.io](https://shields.io/)** - Por los badges profesionales
- **Todos los contribuidores** que han mejorado este proyecto

### Créditos Especiales

- Gracias a todos los que han reportado bugs y sugerido mejoras
- Agradecimiento especial al equipo de desarrollo por su dedicación
- A la comunidad de desarrolladores que utilizan y mejoran constantemente este proyecto

---

## 📞 Contacto y Soporte

¿Preguntas o problemas? Aquí hay algunas formas de conectar:

- **Issues en GitHub**: [Reportar un problema](../../issues)
- **Discussions**: [Unirse a discusiones](../../discussions)
- **Email**: fredyrivas0714@gmail.com
- **Twitter**: [@jfrivas0714](https://twitter.com/)

---

## 📚 Recursos Adicionales

- [Documentación de React](https://react.dev/)
- [Documentación de Express.js](https://expressjs.com/es/)
- [Documentación de Node.js](https://nodejs.org/es/docs/)
- [Guía de REST APIs](https://restfulapi.net/)
- [Mejores Prácticas de Seguridad](https://owasp.org/)

---

<div align="center">

**Hecho con ❤️ por [JFrivas]**

⭐ Si este proyecto te fue útil, considera dejar una estrella en GitHub ⭐

</div>
