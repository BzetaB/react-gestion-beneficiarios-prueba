# Sistema de Gestión de Beneficiarios

Sistema web para la administración de beneficiarios y sus documentos de identidad, desarrollado con React, TypeScript y Tailwind CSS.

## 📋 Descripción

Aplicación frontend que permite:
- ✅ Listar beneficiarios con información de sus documentos
- ✅ Crear nuevos beneficiarios
- ✅ Editar beneficiarios existentes
- ✅ Eliminar beneficiarios
- ✅ Buscar beneficiarios por nombre, apellido o número de documento
- ✅ Filtrar por país y estado del documento
- ✅ Validación de formularios con React Hook Form y Zod

## 🛠️ Tecnologías

- **React 19.2.0** - Biblioteca UI
- **TypeScript** - Tipado estático
- **React Router DOM 7.13.0** - Enrutamiento
- **Tailwind CSS 4.1.18** - Estilos
- **React Hook Form 7.71.1** - Manejo de formularios
- **Zod 4.3.6** - Validación de esquemas
- **Axios 1.13.4** - Cliente HTTP
- **Vite** - Build tool y dev server

## 📁 Estructura del Proyecto
```
src/
├── api/                   # Servicios HTTP
├── components/            # Componentes React
│   └── UI/                # Componentes UI reutilizables
├── constants/             # Constantes
├── hooks/                 # Custom hooks
├── mappers/               # Transformadores de datos
├── models/
│   └── schemas/           # Esquemas Zod
│   └── types/             # Definiciones TypeScript
├── pages/                 # Páginas/Vistas
└── routes/                # Configuración de rutas
```

## 🚀 Instalación

### Prerrequisitos

- Node.js >= 18.x
- npm >= 9.x o

### Pasos

1. **Clonar el repositorio**
```bash
git clone 
cd 
```

2. **Instalar dependencias**
```bash
npm install

## ▶️ Ejecución

### Modo Desarrollo
```bash
npm run dev

La aplicación estará disponible en `http://localhost:5173`