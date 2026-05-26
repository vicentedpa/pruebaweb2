# Gestor de Tareas Colaborativas

Proyecto desarrollado con Node.js + Express para integrar una maqueta frontend con un backend REST funcional.

---

# Tecnologías utilizadas

- Node.js
- Express
- JavaScript
- HTML5
- CSS3
- Fetch API
- REST API

---

# Estructura del Proyecto

proyecto-gestor-tareas/

├── controllers/
│   └── tareasController.js
│
├── middlewares/
│   ├── loggerMiddleware.js
│   └── validationMiddleware.js
│
├── routes/
│   └── tareasRoutes.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
└── README.md

---

# Instalación

## 1. Clonar repositorio

git clone URL_DEL_REPOSITORIO

---

## 2. Entrar al proyecto

cd proyecto-gestor-tareas

---

## 3. Instalar dependencias

npm install

---

# Ejecutar proyecto

## Modo desarrollo

npm run dev

---

## Modo normal

npm start

---

# Abrir en navegador

http://localhost:3000

---

# Funcionalidades

- Listar tareas
- Agregar tareas
- Completar tareas
- Eliminar tareas
- Validaciones frontend y backend
- Middleware de logs
- Integración Fetch API
- CRUD REST

---

# Endpoints REST

## GET /tareas

Obtiene todas las tareas.

---

## POST /tareas

Crea una nueva tarea.

### Body JSON

{
  "descripcion": "Nueva tarea"
}

---

## PUT /tareas/:id

Marca una tarea como completada.

---

## DELETE /tareas/:id

Elimina una tarea.

---

# Códigos HTTP utilizados

| Código | Descripción |
|---|---|
| 200 | Operación exitosa |
| 201 | Recurso creado |
| 400 | Error de validación |
| 404 | Recurso no encontrado |
| 500 | Error interno del servidor |

---

# Validaciones implementadas

- La descripción no puede estar vacía.
- La descripción no puede contener solo espacios.
- Máximo 100 caracteres.

---

# Middlewares utilizados

## loggerMiddleware

Registra las peticiones HTTP en consola.

Ejemplo:

GET /tareas

POST /tareas

---

## validationMiddleware

Valida los datos enviados al crear tareas.

---

# Evidencias solicitadas

- Servidor ejecutándose
- GET funcionando
- POST funcionando
- PUT funcionando
- DELETE funcionando
- Frontend integrado
- Capturas Postman / Thunder Client

---

# Integrantes

- Nombre Integrante 1
- Nombre Integrante 2

---

# Asignatura

Programación Web

---

# Institución

(Ingresar institución)

---