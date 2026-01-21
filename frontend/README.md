# YucatanHub Frontend

Frontend del Sistema de Gestión de Eventos para Haciendas en Yucatán.

## 🏗️ Arquitectura

**Arquitectura Hexagonal (Ports & Adapters)**

```
src/
├── core/           # Dominio (sin dependencias)
├── adapters/       # Infraestructura (Supabase)
└── presentation/   # UI (React Components)
```

## 🚀 Tecnologías

- **React 18** + **TypeScript**
- **Vite** (Build tool)
- **Supabase** (Base de datos)
- **Puerto**: 3001

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Edita .env con tus credenciales de Supabase

# Iniciar desarrollo
npm run dev
```

## 🎨 Diseño

**Estilo**: Apple + Toque Yucateco

**Paleta de Colores**:
- Crema, Arena, Madera
- Azul profundo (contraste)
- Verde henequen (acento)

**Tipografía**:
- Títulos: Playfair Display (serifada/colonial)
- Contenido: Inter (sans-serif/Apple)

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── core/
│   │   ├── entities/          # Hacienda, Cliente, Servicio, etc.
│   │   └── ports/             # Interfaces (IHaciendaRepository)
│   │
│   ├── adapters/
│   │   ├── config/            # Configuración de Supabase
│   │   ├── mappers/           # SQL ↔ TypeScript
│   │   └── repositories/      # Implementaciones concretas
│   │
│   ├── presentation/
│   │   ├── components/
│   │   │   ├── layout/        # Navbar, Footer
│   │   │   ├── haciendas/     # Catálogo de haciendas
│   │   │   ├── reservas/      # Gestión de reservas
│   │   │   └── consultas/     # Panel DQL (evidencia)
│   │   ├── pages/             # Home, Haciendas Reservas
│   │   └── styles/            # CSS global
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── .env                       # Credenciales (NO commitear)
├── .env.example              # Template de credenciales
├── vite.config.ts            # Configuración de Vite
└── package.json
```

## 🔌 Comandos

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Lint
npm run lint
```

## 🌐 URLs

- **Desarrollo**: http://localhost:3001
- **Supabase**: https://fenxyilkdzqwupwvritw.supabase.co

## 📚 Documentación

Ver `frontend_plan.md` en la carpeta brain para el plan completo.

---

**Proyecto**: YucatanHub  
**Arquitectura**: Hexagonal  
**Puerto**: 3001
