# Galery 3D - Next.js + React Three Fiber

Este proyecto es una galería de arte 3D interactiva desarrollada con Next.js y React Three Fiber. Permite navegar en primera persona (FPS) por una sala virtual, visualizar imágenes en las paredes y experimentar una simulación de manos tipo FPS que reaccionan al click derecho del mouse (apuntar).

## Características principales

- Navegación en primera persona con controles tipo FPS (WASD + mouse).
- Galería 3D con imágenes en las paredes (locales y desde Unsplash).
- Simulación de manos en primera persona que reaccionan al click derecho (apuntar).
- Cielo inmersivo y ambiente realista con luces y sombras.
- Código modular y fácil de extender.

## Instalación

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
