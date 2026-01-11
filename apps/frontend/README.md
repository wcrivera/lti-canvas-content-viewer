# 🎨 Frontend - LTI Canvas Content Viewer

Frontend React con Apollo Client, Tailwind CSS y TypeScript.

## ✅ Características

- ✅ React 18
- ✅ Apollo Client (GraphQL)
- ✅ Tailwind CSS
- ✅ TypeScript estricto
- ✅ Vite para desarrollo rápido
- ✅ React Router

## 🚀 Instalación

```bash
# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env
```

## 🏃 Ejecución

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview de producción
npm run preview
```

## 🌐 Desarrollo

El frontend estará disponible en: `http://localhost:5173`

Vite proxy automáticamente las requests a:
- `/graphql` → `http://localhost:3001/graphql`
- `/lti` → `http://localhost:3001/lti`

## 📦 Build

```bash
npm run build
```

Los archivos se generarán en `dist/`
