# 🎯 Juegos de Español

Minijuegos alegres y sin prisa para **español avanzado (C1/C2)** — una PWA personal, 100 % local
(sin servidores, sin cuentas), con la interfaz íntegramente en español.

## Los cuatro juegos

| Juego             | Cómo se juega                                                                                                                                                                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 🟩 **La Palabra** | Adivina la palabra de 5 letras en 6 intentos (estilo Wordle). Una palabra del día (nivel accesible, nunca rarezas) que alimenta tu racha 🔥 + práctica libre ilimitada. Funciona con el teclado físico en el ordenador. Al resolver: baile de letras, definición y traducción. |
| ❓ **Quiz**       | Rondas de 10 preguntas de elección múltiple por tema (vocabulario, gramática, falsos amigos, modismos). Tras cada respuesta, una explicación grande; estrellas y confeti al final.                                                                                             |
| 🃏 **Parejas**    | Une las parejas en dos columnas con rótulo (español ↔ alemán). Cada nivel usa una lista distinta: relajado = palabras del día a día, normal = vocabulario más avanzado, difícil = palabra o modismo ↔ su significado en español.                                               |
| 🧩 **Grupos**     | 16 palabras, 4 categorías ocultas (estilo Connections) — con trampas y explicación didáctica al resolver. Un nivel por dificultad, sin solaparse: relajado = cotidiano (1), normal = intermedio (2), difícil = experto (3).                                                    |

**Sin temporizadores.** Nada mete prisa. La dificultad se elige en cada juego:
😌 Relajado · 🙂 Normal · 🔥 Difícil — y la elección se recuerda. Cada nivel trae
contenido distinto: el relajado se queda en lo cotidiano y no repite el material de
los otros niveles, para que la diferencia entre niveles se note de verdad.

Los aciertos y fallos del Quiz y de Parejas alimentan el planificador de repetición espaciada
**FSRS** (`ts-fsrs`): la app prioriza en silencio lo que estás a punto de olvidar. La pantalla de
Estadísticas muestra tu memoria por tema.

## Contenido (curado a mano, validado con Zod)

- **320 retos curados**: subjuntivo, pasados, conectores, registro, **falsos amigos
  alemán–español**, modismos, colocaciones con trampas de interferencia alemana, y dos packs de
  vocabulario: uno C2/literario y otro de **C1 útil y cotidiano**
- **+530 ejercicios generados automáticamente** a partir del vocabulario y los modismos
  (definición→palabra, español↔alemán, hueco en frase de ejemplo, modismo→significado), lo que
  da ~850 formas de pregunta en el quiz
- **300 palabras** de 5 letras con definición y glosa alemana para La Palabra
- **53 rompecabezas** de Grupos con explicaciones (8 nuevos de vocabulario
  cotidiano A1–A2 —frutas, colores, ropa, casa, familia…— para el nivel relajado)

El quiz agrupa todas las variantes por palabra: un mismo ítem nunca sale dos veces en una ronda
y cada vez puede aparecer con una forma de ejercicio distinta. Lo respondido en la última media
hora se aparta, así que repetir una categoría no repite las mismas preguntas; Parejas y La
Palabra evitan igualmente el material de las últimas partidas.

`npm run validate-content` comprueba esquemas, ids únicos, referencias cruzadas, que el hueco
de cada frase coincida con la respuesta y que la respuesta no se repita entre los distractores.
Añadir contenido = añadir un JSON en `public/content/` y listarlo en `manifest.json`.

## Estructura del proyecto

```
public/content/        packs JSON de contenido + manifest.json
public/icons/          icono SVG fuente + PNGs generados (npm run generate-icons)
scripts/               validate-content.ts, generate-icons.mjs
src/
  content/             esquemas Zod + cargador con índice en memoria
  db/                  Dexie (IndexedDB) + exportar/importar copia de seguridad
  srs/                 adaptador ts-fsrs (cola de repaso ponderada)
  game/                lógica pura y testeable: wordle, quiz, parejas, grupos,
                       exercises (generador de variantes), dificultad, xp,
                       logros, semillas diarias
  fx/                  audio WebAudio sintetizado, partículas, confeti,
                       sacudidas y puntos flotantes (Web Animations API)
  stores/              Zustand (meta/progreso, ajustes)
  components/ui/       Bar, DifficultyPicker, ExplanationCard, Icon (SVG
                       propios), AchievementToast, ErrorBoundary (evita la
                       pantalla en blanco si una pantalla falla al renderizar)
  screens/             una pantalla por ruta
tests/                 vitest (lógica de juego)
```

## Diseño

Tema activo **«Gummy»** (#GimmeGummy): re-skin ASMR / gominola. Gelatina translúcida con
purpurina, paleta arcoíris sobre rosa, tipografía redonda **Baloo 2**, botones/fichas «jelly»
que se hunden, iconos planos sustituidos por **gominolas SVG** (osos, corazones, estrellas,
flores, cerezas, bonbons, anillos, arcoíris) y un **fondo de gominolas animadas**.

- **Capas de estilo**: `tokens.css` (variables) → `base.css` → `components.css` → `glossy.css`
  (brillo 3D) → **`gummy.css`** (importado el último en `main.tsx`). Es un re-skin _scoped_ a
  `.theme-gummy`; no toca la lógica ni el HTML estructural, reutiliza las clases reales. El tema
  fija su propio `color` y `background` en la raíz para que el texto sea legible y no asome una
  franja del tema base por debajo del contenido.
- **Activación**: la clase `theme-gummy` va en `<body>` (en `index.html`). El tema base claro
  (`tokens.css`) queda debajo; para desactivar Gummy basta con quitar esa clase y la importación
  de `gummy.css`.
- **Gominolas (fondo + iconos)**: `src/gummy-decorations.js` (JS vanilla) pinta el fondo de
  gominolas y reemplaza los iconos por SVG glossy. Se **importa** desde `main.tsx` (no se sirve
  como archivo estático) para que Vite lo empaquete con hash en el nombre y cada cambio invalide
  la caché automáticamente; define `window.GummyDecor` como efecto secundario. Se inicializa una
  vez tras el primer render (`App.tsx`) con `GummyDecor.init({ scrollSelector: '.app-scroll' })`.
  El contenedor de scroll real es `#fx-root`, al que se le añade la clase `app-scroll`. La capa de
  gominolas se ajusta a la altura del contenido (no deja franja de scroll vacía). El logo arcoíris
  (`public/logo-gummy-wordmark.png`) se muestra vía la clase `es-brand-text` en la marca.
- **Sin pantalla de inicio**: la app abre directa en Inicio (no hay «Toca para jugar»). El
  desbloqueo de audio de iOS se engancha al primer `pointerdown` en `main.tsx`.
- **Paneles**: las cajas blancas (`.panel`) son transparentes para que se vean las gominolas; su
  texto (títulos, explicaciones, métricas, logros, ajustes) lleva un halo blanco para ser legible.
- **Por pantalla**: Inicio y juegos llevan el fondo lleno de gominolas; Logros/Estadísticas/Ajustes
  sólo un marco en los bordes (centro legible). Lo detecta el JS por `.achievement-grid` /
  `.metric-row` / `.setting-row` / `.topic-row`.
- **Icono de la app**: `public/icons/icon.svg` es una gominola (oso/estrella/corazón/flor sobre
  rosa); `npm run generate-icons` rasteriza los PNG de la PWA. Color de tema/PWA: rosa `#ffd9e8`.
- **Responsive**: verificado sin solapamientos a 360 y 390 px en los cuatro juegos.
- Todo respeta la opción «reducir animaciones» (`prefers-reduced-motion`).

El tema base (debajo de Gummy) es el claro de `tokens.css`: superficies claras, texto ciruela y
paleta de caramelo (verde/azul/morado/naranja/amarillo/rojo); logotipo `LogoBubble`
(`components/ui/Icon.tsx`) e iconos SVG propios, no emojis.

Nota de compatibilidad: la base de datos IndexedDB conserva el nombre interno `la-forja`
(de la primera versión de la app) para no perder el progreso guardado.

## Desarrollo

```bash
npm install
npm run dev                # desarrollo local
npm test                   # vitest
npm run lint               # eslint
npm run validate-content   # valida los packs JSON
npm run build              # tsc + vite build
npm run preview -- --host  # probar la build (necesario para el service worker)
```

**Stack**: React 18 + TypeScript estricto · Vite · Zustand · Dexie · ts-fsrs ·
Framer Motion · canvas-confetti · vite-plugin-pwa. Sonido y efectos sin assets:
WebAudio sintetizado y Web Animations API.

## Despliegue

Cada push a `main` ejecuta lint + tests + validación + build y despliega a GitHub Pages
(`.github/workflows/deploy.yml`). Pages está configurado con _Source: GitHub Actions_.

> ⚠️ **Importante (no cambiar):** en _Settings → Pages → Build and deployment_, la fuente
> **debe** ser **GitHub Actions**. Si se pone en _Deploy from a branch_, GitHub publica los
> archivos **en crudo** del repositorio: entonces se sirve el `index.html` de desarrollo, que
> apunta a `/src/main.tsx` (TypeScript sin compilar que el navegador no puede ejecutar) y la app
> se queda en **pantalla en blanco**. Solo el `index.html` ya **construido** (en `dist/`, que
> apunta a `/Espanol-Games/assets/*.js`) funciona en producción.

App: `https://nicolehahn2890.github.io/Espanol-Games/` — en el iPhone: Safari → Compartir →
**Añadir a pantalla de inicio**.

**Actualizaciones**: un service worker antiguo «pegado» (sobre todo en iOS) puede seguir
sirviendo una copia en caché que apunta a un JS que ya no existe y dejar la **pantalla en
blanco** tras cada despliegue. Para evitarlo, el PWA usa ahora un service worker
**autodestructivo** (`selfDestroying: true` en `vite.config.ts`): en la siguiente visita borra
todas las cachés, se da de baja y la app pasa a cargarse como una web normal, siempre con la
última versión publicada. Sigue habiendo un botón «Actualizar la app» en **Ajustes** que limpia
cachés y recarga. Contrapartida: sin service worker activo no hay modo offline; cuando el
despliegue esté estable se puede reactivar el precaché quitando `selfDestroying`.

**Diagnóstico de arranque**: en el móvil no hay consola, así que `index.html` lleva un guion
inline que, si la app no llega a pintar nada, muestra en pantalla **qué** falló (un error de
código, una promesa rechazada, un recurso que no cargó o que el bundle no se ejecutó —con el
`user agent`), en vez de quedarse en blanco. `main.tsx` marca `window.__APP_BOOTED__` tras montar
React para que ese vigía no salte en un arranque sano. Junto al `ErrorBoundary` de React (que
atrapa fallos al renderizar una pantalla), cualquier futura «pantalla en blanco» queda explicada.

## Copias de seguridad

El progreso vive solo en el dispositivo. En **Ajustes → Exportar copia** se descarga un JSON con
todo (incluido el estado FSRS), reimportable cuando quieras. Conviene exportar de vez en cuando:
iOS puede limpiar el almacenamiento de webs sin uso prolongado.
