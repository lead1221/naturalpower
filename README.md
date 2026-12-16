# Natural Power CO · Landing page

Fuerza ancestral, ritmo y agua. Landing de coaching online hecha con React + Vite + Tailwind CSS.

## 1. Ver la página en tu computador

1. Instala **Node.js LTS** (una sola vez): https://nodejs.org (o en PowerShell: `winget install OpenJS.NodeJS.LTS`).
2. Abre una terminal en esta carpeta y ejecuta:

```bash
npm install
npm run dev
```

3. Abre el enlace que aparece (normalmente http://localhost:5173).

## 2. Cambiar tus datos

Todo está en **`src/config.js`**:

| Qué | Variable |
| --- | --- |
| Tu nombre (firma en "Quién soy") | `FOUNDER_NAME` |
| WhatsApp | `WHATSAPP_NUMBER` |
| Formulario de Google | `FORM_URL` |
| Playlist de Spotify | `SPOTIFY_URL`, `SPOTIFY_EMBED` |
| Instagram / TikTok (vacío = oculto) | `INSTAGRAM_URL`, `TIKTOK_URL` |
| Etiquetas "Foto de referencia" | `SHOW_PHOTO_GUIDES` (ponlo en `false` antes de publicar) |

## 3. Fotos

Tus fotos están en `public/images/` (convertidas desde los RAW `.NEF` a JPG de 1800 px):

| Lugar en la página | Foto actual |
| --- | --- |
| Hero (arco grande) | `foto-05.jpg` (tuya) |
| Hero (foto pequeña) | `foto-06.jpg` (tuya) |
| Quién soy (grande) | `foto-04.jpg` (tuya) |
| Quién soy (pequeña, agua) | Referencia de Unsplash: tú nadando o en apnea |
| Pilar 01 · Fuerza Primitiva | `foto-07.jpg` (tuya) |
| Pilar 02 · Fluidez & Adaptación | Referencia: respiración o movilidad junto al agua |
| Pilar 03 · Nutrición Consciente | Referencia: tu comida real vista desde arriba |
| Pilar 04 · Equilibrio Holístico | Referencia: calma en la naturaleza (río, piedra, montaña) |
| Cierre (fondo) | Referencia: foto bajo el agua con rayos de luz |

`foto-01`, `02`, `03` y `08` también están en la carpeta por si quieres cambiarlas.

**Para reemplazar una foto:** guarda la tuya en `public/images/` (por ejemplo `agua.jpg`), y en `src/config.js`, dentro de `PHOTOS`, cambia su `src` por `'/images/agua.jpg'` y borra la línea `guide` para quitar la etiqueta. Con `position` ajustas el encuadre (`'50% 20%'` sube el foco hacia la cara).

### Lista de fotos para tu próxima sesión
- Luz de día, sin flash; mejor en la mañana o al atardecer.
- Expresiones reales: sonrisa tranquila, riendo, conversando, concentrada en una serie.
- Agua: nadando, en apnea, saliendo de la piscina o del mar.
- Naturaleza: estirando o respirando en un río, montaña o parque.
- Comida real tuya desde arriba, en mesa de madera.
- Algún plano con un animal (tu mascota) y uno con audífonos o en la consola de DJ.
- Ropa en tonos tierra, verde o arena (combina con la paleta de la página).

## 4. Herramienta privada: generador de planes (`/seguimiento`)

Con `npm run dev` corriendo, el generador de planes de seguimiento está en **http://localhost:5173/seguimiento** y pide usuario y contraseña.

1. Copia `.env.example` como `.env` (en esta misma carpeta) y pon tu usuario y contraseña:
   ```
   SEGUIMIENTO_USER=tu_usuario
   SEGUIMIENTO_PASSWORD=una_contraseña_larga
   ```
2. Reinicia `npm run dev` (Ctrl + C y otra vez `npm run dev`).
3. Abre `/seguimiento`: el navegador te pedirá los datos.

- El generador vive en `herramientas/seguimiento.html`. Se actualiza ejecutando `node bundle.mjs` en `Seguimiento entrenamiento Natural Power/_fuente-generador`.
- **No se publica:** `npm run build` no lo incluye, y el `.env` está en `.gitignore`.
- Sin `.env`, la ruta responde "Configura SEGUIMIENTO_USER y SEGUIMIENTO_PASSWORD…" y no deja entrar.
- Los archivos de tus clientes (.json) siguen en la carpeta `Clientes`; no los guardes dentro de este proyecto.

## 5. Publicar

La página se publica sola en **https://lead1221.github.io/naturalpower/** con GitHub Pages.
Cada `git push` a la rama `main` la vuelve a compilar y publicar (en 1–2 minutos; el avance se ve en la pestaña **Actions** del repo).

```bash
git add -A
git commit -m "Describe tu cambio"
git push
```

- Configuración (una sola vez): en GitHub, **Settings → Pages → Source: "GitHub Actions"**.
- El flujo está en `.github/workflows/deploy.yml`.
- Para probar la versión publicada en tu computador: `npm run build` y `npm run preview`, y abre http://localhost:4173/naturalpower/
- Si cambias el nombre del repositorio, cambia también `base` en `vite.config.js`.
- Fotos nuevas en `src/config.js`: usa `` `${import.meta.env.BASE_URL}images/tu-foto.jpg` `` en vez de `'/images/tu-foto.jpg'`, para que funcionen en GitHub Pages.

Las fotos de referencia vienen de [Unsplash](https://unsplash.com/license) (uso libre). Aun así, lo ideal es reemplazarlas por fotos tuyas antes de publicar.
