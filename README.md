# Galería 3D - Experiencia Inmersiva

Este proyecto es una galería de arte 3D interactiva desarrollada con Next.js y React Three Fiber. Permite navegar en primera persona por espacios virtuales únicos, visualizar obras de arte y experimentar un entorno inmersivo con carga optimizada y interfaz moderna.

## ✨ Características principales

### Interfaz de Usuario
- **Pantalla de introducción** elegante con animaciones fluidas
- **Sistema de carga progresiva** con indicadores visuales
- **Experiencia optimizada** para carga rápida inicial

### Experiencia 3D
- Navegación en primera persona con controles tipo FPS (WASD + mouse)
- Galería 3D con imágenes y modelos 3D interactivos
- Múltiples espacios: salas, cuevas, plataformas y ambientes únicos
- Simulación de manos en primera persona que reaccionan al click derecho
- Cielo estrellado inmersivo con múltiples capas

### Optimización y Carga
- **Carga real de recursos**: Sistema que monitorea la carga real de texturas y modelos 3D
- **Pre-carga inteligente**: Todos los recursos se cargan en segundo plano durante la pantalla de carga
- **Progreso real**: La barra de progreso refleja el estado real de carga de los recursos
- **Carga lazy de componentes** para mejor rendimiento inicial
- **Suspense boundaries** para carga progresiva
- **Configuración de GPU** optimizada para alto rendimiento
- **Fallback system** para asegurar que la aplicación siempre termine de cargar

## 🎮 Controles

| Tecla/Acción | Función |
|--------------|---------|
| `WASD` | Movimiento (adelante, atrás, izquierda, derecha) |
| `Mouse` | Mirar alrededor |
| `Shift` | Correr |
| `ESC` | Liberar cursor |
| `Click derecho` | Apuntar (simulación de manos) |

## 🚀 Instalación

1. Clona el repositorio:

```bash
git clone <url-del-repo>
cd galery
```

2. Instala las dependencias:

```bash
npm install
# o
yarn install
# o
pnpm install
```

## Ejecución en desarrollo

```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la galería.

## Uso

- Haz click en la escena para activar el control FPS.
- Usa WASD para moverte y el mouse para mirar alrededor.
- Haz click derecho en cualquier momento para alternar la posición de las manos (simulación de apuntar).

## Archivos relevantes

- `src/app/ThreeGallery.js`: Componente principal de la galería 3D.
- `public/`: Imágenes y modelos 3D utilizados en la escena.

## Requisitos

- Node.js 18+
- Navegador moderno compatible con WebGL

## Créditos

- [Next.js](https://nextjs.org)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/getting-started/introduction)
- [drei](https://github.com/pmndrs/drei)
- [Unsplash API](https://unsplash.com/developers)

---

Para dudas o mejoras, abre un issue o pull request.
