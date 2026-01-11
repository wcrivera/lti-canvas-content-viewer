# 🚀 Backend - LTI Canvas Content Viewer

Backend completo con GraphQL, MongoDB, Redis y LTI 1.1.

## ✅ Características

- ✅ GraphQL con Apollo Server
- ✅ MongoDB con Mongoose
- ✅ Redis para caché
- ✅ LTI 1.1 (no requiere admin access)
- ✅ Canvas API con rate limiting y retry
- ✅ TypeScript estricto
- ✅ Logging con Winston
- ✅ Error handling robusto

## 🚀 Instalación

```bash
# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env

# Editar .env con tus valores
nano .env
```

## ⚙️ Configuración

Edita `.env`:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/lti_canvas_dev

# Canvas API (crea tu token en Canvas)
CANVAS_API_URL=https://canvas.instructure.com
CANVAS_ACCESS_TOKEN=tu_token_aqui

# LTI 1.1 (genera con openssl)
LTI_CONSUMER_KEY=$(openssl rand -hex 16)
LTI_CONSUMER_SECRET=$(openssl rand -hex 32)
```

## 🏃 Ejecución

```bash
# Desarrollo
npm run dev

# Producción
npm run build
npm start
```

## 📊 Endpoints

- `GET /health` - Health check
- `POST /lti/launch` - LTI launch desde Canvas
- `POST /lti/validate` - Validar sesión
- `POST /graphql` - GraphQL endpoint

## 🧪 Testing

```bash
# Health check
curl http://localhost:3001/health

# GraphQL Playground
open http://localhost:3001/graphql
```
