# 🔐 Login & Register System

Sistema completo de autenticación de usuarios construido con React, Node.js, Express y MongoDB. Incluye registro, inicio de sesión, manejo de sesiones y diseño responsive con animaciones modernas.

![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=flat&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=flat&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-6.x-47A248?style=flat&logo=mongodb&logoColor=white)
![Material-UI](https://img.shields.io/badge/Material--UI-5.x-007FFF?style=flat&logo=mui&logoColor=white)

## 📸 Preview

- ✨ Diseño moderno con animaciones fluidas
- 📱 100% Responsive (Mobile, Tablet, Desktop)
- 🔒 Autenticación segura con bcrypt
- 💾 Persistencia de sesión con localStorage
- 🎨 UI premium con Material-UI

## 🚀 Características

### Frontend

- ⚛️ **React 18** con hooks modernos
- ⚡ **Vite** para desarrollo ultra rápido
- 🎨 **Material-UI** para componentes elegantes
- 🎭 **Animaciones CSS** personalizadas (fade, slide, shake, bounce)
- 📱 **Diseño Responsive** con 4 breakpoints
- 🔄 **React Router** para navegación
- 🌐 **Axios** para peticiones HTTP

### Backend

- 🟢 **Node.js** + **Express** para API REST
- 🍃 **MongoDB** con **Mongoose** para base de datos
- 🔐 **Bcrypt** para encriptación de contraseñas
- 🌍 **CORS** habilitado
- 🔄 **Nodemon** para hot-reload en desarrollo

### Seguridad

- 🔒 Hash de contraseñas con bcrypt
- ✅ Validación de datos en backend
- 🚫 Prevención de duplicados de email
- 🛡️ Manejo de errores robusto

## 📁 Estructura del Proyecto

```
login-page-final/
├── client/
│   └── vite-project/
│       ├── src/
│       │   ├── components/
│       │   │   ├── Header.jsx
│       │   │   ├── Header.css
│       │   │   └── Alerts.jsx
│       │   ├── pages/
│       │   │   ├── LoginUser.jsx
│       │   │   ├── LoginUser.css
│       │   │   ├── RegisterUser.jsx
│       │   │   ├── RegisterUser.css
│       │   │   └── Homep.jsx
│       │   ├── App.jsx
│       │   ├── App.css
│       │   └── main.jsx
│       ├── index.html
│       ├── vite.config.js
│       └── package.json
│
└── server/
    ├── controllers/
    │   └── userController.js
    ├── models/
    │   └── userModel.js
    ├── routes/
    │   └── userRoutes.js
    ├── config/
    │   └── db.js
    ├── index.js
    └── package.json
```

## 🛠️ Instalación

### Prerrequisitos

- Node.js 18.x o superior
- MongoDB instalado y corriendo
- npm o yarn

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd login-page-final
```

### 2. Configurar Backend

```bash
cd server
npm install
```

Crear archivo `.env` en la carpeta `server/`:

```env
MONGO_URI=url de la base de datos/nombre-base-de-datos
PORT=puerto
```

### 3. Configurar Frontend

```bash
cd client/vite-project
npm install
```

## 🎯 Uso

### Iniciar el servidor (Backend)

```bash
cd server
npm run dev
```

El servidor estará corriendo en `http://localhost:8000`

### Iniciar el cliente (Frontend)

```bash
cd client/vite-project
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 📡 API Endpoints

### POST `/api/registerUser`

Registra un nuevo usuario

**Body:**

```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (201):**

```json
{
  "message": "Usuario creado con Exito",
  "user": {
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

### POST `/api/loginUser`

Inicia sesión

**Body:**

```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (200):**

```json
{
  "message": "Login exitoso",
  "user": {
    "username": "john_doe",
    "email": "john@example.com"
  }
}
```

## 🎨 Animaciones

El proyecto incluye animaciones CSS personalizadas:

- **fadeInScale**: Entrada del formulario
- **slideInRight**: Inputs escalonados
- **slideInShake**: Alertas de error
- **slideInBounce**: Alertas de éxito
- **slideDownFade**: Banner de bienvenida
- **pulse**: Indicador de carga

## 📱 Responsive Breakpoints

| Breakpoint   | Ancho          | Uso            |
| ------------ | -------------- | -------------- |
| Desktop      | > 1024px       | Contenedor 30% |
| Tablet       | 768px - 1024px | Contenedor 50% |
| Tablet Small | 481px - 768px  | Contenedor 70% |
| Mobile       | 320px - 480px  | Contenedor 90% |
| Mobile Small | < 320px        | Contenedor 95% |

## 🔧 Scripts Disponibles

### Frontend

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Construye para producción
npm run preview  # Preview de la build de producción
```

### Backend

```bash
npm run dev      # Inicia con nodemon (hot-reload)
npm start        # Inicia en modo producción
```

## 🛡️ Variables de Entorno

### Backend (.env)

```env
MONGO_URI=url de la base de datos/nombre-base-de-datos
PORT=puerto
```

## 🌟 Características Destacadas

### UX/UI

- ✅ Feedback visual instantáneo
- ✅ Loading states con spinners
- ✅ Mensajes de error descriptivos
- ✅ Animaciones suaves y profesionales
- ✅ Dark mode en Material-UI AppBar

### Performance

- ✅ Vite para HMR ultra rápido
- ✅ Lazy loading de componentes
- ✅ Optimización de animaciones CSS
- ✅ Sin re-renders innecesarios

### Accesibilidad

- ✅ Labels en formularios
- ✅ Font-size 16px en mobile (no zoom iOS)
- ✅ Contraste adecuado
- ✅ Navegación con teclado

## 📦 Dependencias Principales

### Frontend

```json
{
  "react": "^18.3.1",
  "react-router-dom": "^7.10.1",
  "@mui/material": "^6.3.1",
  "@emotion/react": "^11.14.0",
  "axios": "^1.7.9"
}
```

### Backend

```json
{
  "express": "^4.21.2",
  "mongoose": "^8.9.4",
  "bcrypt": "^5.1.1",
  "cors": "^2.8.5",
  "dotenv": "^16.4.7"
}
```

## 🐛 Troubleshooting

### Error: Cannot connect to MongoDB

```bash
# Verifica que MongoDB esté corriendo
sudo systemctl status mongod  # Linux
brew services list  # macOS
```

### Error: Port already in use

```bash
# Cambiar puerto en .env (backend) o vite.config.js (frontend)
```

### Animaciones no funcionan

```bash
# Verifica que los archivos CSS estén importados
# Revisa la consola del navegador
```

## 👨‍💻 Autor

notJona
⭐ **¡Si te gustó este proyecto, dale una estrella!**
