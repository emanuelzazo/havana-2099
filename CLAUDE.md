# 04 · HAVANA 2099

> Sitio oficial (one-pager) de un videojuego RPG de mundo abierto ficticio: una Habana futurista controlada por cinco corporaciones. Tagline: *"The island never disappeared. The future only changed who owned it."* Desarrollador ficticio "Solvex Interactive", antagonista corporativo "Solvex Corp".

Proyecto **#4** del portafolio de demos en `motionsites para demo/`. Ver [`../CLAUDE.md`](../CLAUDE.md) para el mapa general de todas las carpetas.

## Cómo correr el proyecto

```bash
cd "04-havana-2099"
npm install       # node_modules ya está presente
npm run dev        # → http://localhost:5183  (puerto fijo, strictPort: true)
npm run build       # tsc -b && vite build → genera dist/
npm run preview      # sirve el build de dist/
```

## Stack técnico

⚠️ Este es el único proyecto del portafolio en **React 19** + **Tailwind v4** (los demás usan React 18 + Tailwind v3) — no compartas dependencias/configs entre este y los otros sin revisar breaking changes.

- React 19.0.1 + React DOM 19.0.1
- TypeScript ~5.8.2, `strict: true`, `noUnusedLocals`/`noUnusedParameters`
- Vite 6.2.3 + `@vitejs/plugin-react`
- **Tailwind CSS 4.1.14** vía `@tailwindcss/vite` (⚠️ NO usa PostCSS ni `tailwind.config.js` — el theming vive en `@theme` dentro de `src/index.css`)
- `motion` (Framer Motion v12, importado como `motion/react`)
- `lucide-react`

## Estructura

```
04-havana-2099/
├── ASSET_PROMPTS.md            # Prompts de generación de assets con IA (ver abajo) — muy útil, léelo antes de regenerar arte
├── index.html
├── package.json
├── vite.config.ts               # plugins react + tailwindcss(), server.port 5183, strictPort true
├── dist/                          # build de producción ya generado
├── public/assets/images/           # 30 imágenes .webp
└── src/
    ├── main.tsx
    ├── App.tsx                       # orquesta las 14 secciones + barra de progreso de scroll + capa de "grain"/noise fija
    ├── index.css                      # Tailwind v4 @theme: paleta, fuentes, utilidades custom (.glass, .hud-label, .text-glow-cyan...)
    ├── data/                           # ⚠️ VACÍA — ver nota abajo
    ├── lib/
    │   └── variants.ts                  # variantes reutilizables de motion (fadeUp, blurReveal, maskReveal, scaleIn, staggerContainer...)
    ├── hooks/
    │   └── useMouseParallax.ts            # parallax de cursor con motion values + spring (usado en Hero)
    └── components/
        ├── GameButton.tsx, GlowField.tsx, HudLabel.tsx, Nav.tsx, Particles.tsx, Reveal.tsx, RevealWords.tsx
        └── sections/
            ├── Hero.tsx, Story.tsx, Malecon.tsx, Gameplay.tsx, Characters.tsx, Weapons.tsx
            └── Vehicles.tsx, Drones.tsx, CityMap.tsx, Factions.tsx, Gallery.tsx, Trailer.tsx, Footer.tsx
```

**`src/data/` está vacía a propósito** (por así decirlo): no es un error funcional, simplemente **no se usa** — todos los datos del juego (armas, vehículos, personajes, facciones, drones, hotspots del mapa) están hardcodeados como arrays constantes **dentro de cada componente de sección** (`WEAPONS` en `Weapons.tsx`, `VEHICLES` en `Vehicles.tsx`, etc.). Si se necesita centralizar los datos en el futuro, esa sería la carpeta natural para hacerlo, pero hoy no contiene nada.

## Orden de secciones (en `App.tsx`)

Nav → Hero (`#top`) → Story (`#story`) → Malecón → Gameplay (`#gameplay`) → Characters (`#characters`) → Weapons (`#weapons`) → Vehicles → Drones → CityMap (`#map`) → Factions (`#factions`) → Gallery → Trailer → Footer

## Diseño

- **Colores** (tokens `@theme` en `index.css`): fondo `#050506` (`--color-bg`), elevado `#0b0b0e`, panel `#0f0f13`, texto `ink #f5f5f7` / `muted #9a9aa5` / `faint #55555f`, acentos neón: cian `#00e5ff`, magenta `#ff2fd0`, púrpura `#8b5cf6`, azul `#3b82f6`, naranja `#ff7a1a` (cada acento mapea a una sección/facción distinta).
- **Tipografías**: `--font-sans` = Inter (texto general), `--font-mono` = JetBrains Mono (usada en `.hud-label`, las etiquetas tipo `[01] The Story` que numeran cada sección).
- **Estética**: cyberpunk oscuro, glassmorphism (`.glass`/`.glass-strong`), textura de ruido fija sobre toda la página (`.noise-fixed`, SVG `feTurbulence`), easing consistente `[0.16, 1, 0.3, 1]`, tipografía responsive en `vw` para títulos grandes.
- Reveal-on-scroll sistemático vía `Reveal`/`RevealWords` + variante `blurReveal`.

## `ASSET_PROMPTS.md`

Documento operativo (no código) con los prompts exactos usados para generar el arte del sitio con IA (Midjourney/DALL·E/Stable Diffusion/Firefly, y algunos ya generados con `gpt-image-1`). Explica: exportar todo en `.webp`, dónde colocarlo (`public/assets/images/`, sin tocar código), y da un prompt detallado por cada arma, vehículo, punto del mapa y fondo del footer. Útil como referencia si se quieren regenerar o mejorar imágenes sin tocar el código — el color por categoría (naranja=armas, azul=vehículos) ya está fijado en CSS.

## Cosas a tener en cuenta / bugs corregidos en esta revisión

- ✅ **Corregido**: `Drones.tsx` y `Factions.tsx` referenciaban `/assets/images/12-drone.webp` y `/assets/images/14-faction.webp`, pero los archivos reales en `public/assets/images/` se llamaban `12-drone-01.webp` y `14-faction-01.webp` — las imágenes de la sección Drones y las 4 tarjetas de Facciones no cargaban. Se renombraron los archivos físicos (quitando el sufijo `-01`) para que coincidan con el código.
- **`Trailer.tsx`** es un placeholder intencional: el modal solo muestra "Trailer coming soon." — no es un bug, es contenido pendiente.
- **Curiosidad menor sin impacto visual**: en `Characters.tsx`, la `key` interna del objeto del personaje principal ("main", Ana Reyes) apunta a la imagen `08-character-rebel.webp`, y la `key` "rebel" (Kiko) apunta a `07-character-main.webp` — están cruzadas respecto al nombre de archivo, aunque ambos archivos existen y nada se rompe visualmente.
- `dist/` está commiteado junto al código fuente (normal en este portafolio, ya que no hay `.gitignore`); si se versiona con git, excluir `node_modules/`, `dist/` y `tsconfig.tsbuildinfo`.

## Lo que se revisó y está limpio

- Sin `TODO`/`FIXME`/`console.log`.
- Sin componentes huérfanos — los 7 componentes de `components/` y las 13 secciones están todos importados y en uso.
- Se limpiaron los `.DS_Store` sueltos de esta carpeta.
