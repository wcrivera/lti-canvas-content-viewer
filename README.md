# 🎓 LTI Canvas Content Viewer

Sistema completo para visualizar contenido de Canvas de forma optimizada usando LTI 1.1, GraphQL y React.

## 🏗️ Arquitectura

```
lti-canvas-content-viewer/
├── apps/
│   ├── backend/          # Node.js + Express + GraphQL + MongoDB
│   └── frontend/         # React + Vite + Apollo Client + Tailwind
├── packages/
│   └── shared-types/     # Tipos TypeScript compartidos
└── docker-compose.yml    # MongoDB + Redis
```

## ✨ Características

- ✅ **LTI 1.1** - No requiere acceso de administrador Canvas
- ✅ **GraphQL** - Queries optimizadas con DataLoaders
- ✅ **Caché inteligente** - MongoDB + Redis con TTL configurable
- ✅ **TypeScript estricto** - 100% type-safe
- ✅ **Canvas API** - Parseo inteligente de módulos
- ✅ **UI moderna** - React + Tailwind + Framer Motion
- ✅ **Production-ready** - Logging, monitoring, error handling

## 🚀 Quickstart (5 minutos)

### 1. Requisitos
- Node.js 18+
- Docker (para MongoDB y Redis)
- Canvas API Token

### 2. Instalación

```bash
# Clonar repositorio
git clone https://github.com/wcrivera/lti-canvas-content-viewer.git
cd lti-canvas-content-viewer

# Instalar dependencias (monorepo)
npm install

# Iniciar servicios (MongoDB + Redis)
npm run docker:up

# Configurar variables de entorno
cp apps/backend/.env.example apps/backend/.env
cp apps/frontend/.env.example apps/frontend/.env

# Editar apps/backend/.env con tus datos
```

### 3. Desarrollo

```bash
# Iniciar backend y frontend simultáneamente
npm run dev

# Backend: http://localhost:3001
# Frontend: http://localhost:5173
# GraphQL Playground: http://localhost:3001/graphql
```

## 📋 Configuración Canvas

### Crear Canvas API Token

1. En Canvas: **Account → Settings → Approved Integrations**
2. Click **+ New Access Token**
3. Permisos necesarios:
   - ✅ Lectura de cursos
   - ✅ Lectura de módulos
   - ✅ Lectura de páginas
   - ✅ Lectura de quizzes
4. Copiar token a `apps/backend/.env`

### Configurar LTI 1.1 en Canvas

1. En tu curso: **Settings → Apps → View App Configurations**
2. Click **+ App**
3. Seleccionar **By URL** o **Paste XML**
4. Completar:
   - **Name**: Canvas Content Viewer
   - **Consumer Key**: (mismo que `LTI_CONSUMER_KEY` en .env)
   - **Shared Secret**: (mismo que `LTI_CONSUMER_SECRET` en .env)
   - **Launch URL**: `https://tu-servidor.com/lti/launch`

**XML de configuración** (apps/backend/lti-config.xml):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<cartridge_basiclti_link xmlns="http://www.imsglobal.org/xsd/imslticc_v1p0"
    xmlns:blti = "http://www.imsglobal.org/xsd/imsbasiclti_v1p0"
    xmlns:lticm ="http://www.imsglobal.org/xsd/imslticm_v1p0"
    xmlns:lticp ="http://www.imsglobal.org/xsd/imslticp_v1p0"
    xmlns:xsi = "http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation = "http://www.imsglobal.org/xsd/imslticc_v1p0 http://www.imsglobal.org/xsd/lti/ltiv1p0/imslticc_v1p0.xsd
    http://www.imsglobal.org/xsd/imsbasiclti_v1p0 http://www.imsglobal.org/xsd/lti/ltiv1p0/imsbasiclti_v1p0.xsd
    http://www.imsglobal.org/xsd/imslticm_v1p0 http://www.imsglobal.org/xsd/lti/ltiv1p0/imslticm_v1p0.xsd
    http://www.imsglobal.org/xsd/imslticp_v1p0 http://www.imsglobal.org/xsd/lti/ltiv1p0/imslticp_v1p0.xsd">
    <blti:title>Canvas Content Viewer</blti:title>
    <blti:description>Visualiza el contenido de Canvas de forma optimizada</blti:description>
    <blti:launch_url>https://tu-servidor.com/lti/launch</blti:launch_url>
    <blti:extensions platform="canvas.instructure.com">
      <lticm:property name="privacy_level">public</lticm:property>
      <lticm:options name="course_navigation">
        <lticm:property name="enabled">true</lticm:property>
        <lticm:property name="text">Content Viewer</lticm:property>
      </lticm:options>
    </blti:extensions>
</cartridge_basiclti_link>
```

## 📚 Documentación

- [Arquitectura detallada](./ARCHITECTURE.md)
- [Guía de desarrollo](./apps/backend/README.md)
- [Guía de deployment](./DEPLOYMENT.md)
- [API GraphQL](./apps/backend/GRAPHQL.md)

## 🧪 Testing

```bash
# Tests unitarios
npm run test

# Tests con coverage
npm run test:coverage

# Lint
npm run lint

# Type check
npm run type-check
```

## 📦 Build & Deploy

```bash
# Build para producción
npm run build

# Los builds estarán en:
# - apps/backend/dist
# - apps/frontend/dist
```

## 🐳 Docker

```bash
# Iniciar servicios
npm run docker:up

# Ver logs
npm run docker:logs

# Detener servicios
npm run docker:down
```

## 🔧 Stack Tecnológico

### Backend
- Node.js 18+
- Express.js
- Apollo Server (GraphQL)
- MongoDB + Mongoose
- Redis (caché)
- TypeScript 5+

### Frontend
- React 18
- Vite
- Apollo Client
- Tailwind CSS
- Framer Motion
- TypeScript 5+

### Shared
- Zod (validación)
- Axios (Canvas API)
- Winston (logging)

## 📄 Licencia

MIT © Wolfgang Rivera

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor abre un issue primero para discutir los cambios.

## 📞 Soporte

- **Email**: wcrivera@uc.cl
- **Issues**: [GitHub Issues](https://github.com/wcrivera/lti-canvas-content-viewer/issues)
# lti-canvas-content-viewer
