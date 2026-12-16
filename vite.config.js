import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { timingSafeEqual } from 'node:crypto'

// ─────────────────────────────────────────────────────────────
//  /seguimiento · Generador de planes (herramienta privada)
//  - Solo existe con el servidor local (npm run dev / npm run preview); no se publica en el build.
//  - Pide usuario y contraseña definidos en .env: SEGUIMIENTO_USER y SEGUIMIENTO_PASSWORD.
//  - El HTML vive en herramientas/seguimiento.html y se sirve tal cual.
// ─────────────────────────────────────────────────────────────
function seguimientoPrivado(env) {
  const file = fileURLToPath(new URL('./herramientas/seguimiento.html', import.meta.url))
  const user = env.SEGUIMIENTO_USER || ''
  const pass = env.SEGUIMIENTO_PASSWORD || ''

  const same = (a, b) => {
    const x = Buffer.from(a), y = Buffer.from(b)
    return x.length === y.length && timingSafeEqual(x, y)
  }

  const middleware = (req, res, next) => {
    const url = decodeURIComponent((req.url || '').split('?')[0]).toLowerCase()

    // Nadie puede pedir el archivo directamente y saltarse la contraseña
    if (url.includes('/herramientas')) {
      res.statusCode = 404
      return res.end('Not found')
    }
    if (url !== '/seguimiento' && url !== '/seguimiento/') return next()

    res.setHeader('Cache-Control', 'no-store')
    if (!user || !pass) {
      res.statusCode = 503
      res.setHeader('Content-Type', 'text/plain; charset=utf-8')
      return res.end('Configura SEGUIMIENTO_USER y SEGUIMIENTO_PASSWORD en el archivo .env y reinicia npm run dev.')
    }

    const [scheme, token] = (req.headers.authorization || '').split(' ')
    const [u, ...rest] = scheme === 'Basic' && token ? Buffer.from(token, 'base64').toString('utf8').split(':') : ['']
    const ok = same(u, user) & same(rest.join(':'), pass)
    if (!ok) {
      res.statusCode = 401
      res.setHeader('WWW-Authenticate', 'Basic realm="Seguimiento Natural Power", charset="UTF-8"')
      res.setHeader('Content-Type', 'text/plain; charset=utf-8')
      return res.end('Acceso restringido.')
    }

    if (!fs.existsSync(file)) {
      res.statusCode = 500
      res.setHeader('Content-Type', 'text/plain; charset=utf-8')
      return res.end('No encuentro herramientas/seguimiento.html. Ejecuta node bundle.mjs en _fuente-generador.')
    }
    res.statusCode = 200
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.end(fs.readFileSync(file))
  }

  return {
    name: 'seguimiento-privado',
    configureServer(server) { server.middlewares.use(middleware) },
    configurePreviewServer(server) { server.middlewares.use(middleware) },
  }
}

export default defineConfig(({ command, mode }) => {
  // Sin prefijo VITE_: estas variables nunca llegan al navegador
  const env = loadEnv(mode, process.cwd(), '')
  return {
    // GitHub Pages sirve la página en https://lead1221.github.io/naturalpower/
    // En local (npm run dev) sigue en http://localhost:5173/
    base: command === 'build' ? '/naturalpower/' : '/',
    plugins: [react(), seguimientoPrivado(env)],
  }
})
