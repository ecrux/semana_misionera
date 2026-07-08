# Hablemos del Evangelio — Foro Conversatorio

Plataforma web de preguntas anónimas con 3 vistas. Es estática (se sincroniza
entre dispositivos por internet mediante mensajería pública), servida con un
pequeño servidor Node sin dependencias, ideal para Railway.

## Vistas (rutas)
- Público (escribir pregunta): `https://TU-DOMINIO/#preguntar`
- Moderador (requiere código):  `https://TU-DOMINIO/#moderador`
- Pantalla (requiere código):    `https://TU-DOMINIO/#pantalla`
- Inicio con botones y QR:        `https://TU-DOMINIO/`

## Configuración
Edita las primeras líneas del bloque `CONFIG` dentro de `public/index.html`:
- `ROOM`      : sala única del evento (cámbiala para empezar limpio).
- `MOD_CODE`  : código de acceso para Moderador y Pantalla (por defecto `IPUC2026`).
- `LEMA`, `SUBTITULO` : textos de marca.

## Desplegar en Railway (desde tu repo)
1. Copia el contenido de esta carpeta a la raíz de tu repositorio y haz commit/push.
2. En Railway: **New Project → Deploy from GitHub repo** y elige tu repo.
   - Railway detecta Node (Nixpacks) y ejecuta `npm start` → `node server.js`.
   - No hay dependencias que instalar.
3. Cuando termine el deploy, en **Settings → Networking** genera un dominio o
   agrega tu **Custom Domain** (crea el registro CNAME que Railway te indique).
4. Abre `https://TU-DOMINIO/` y prueba las vistas.

## Probar localmente
```
npm start
# abre http://localhost:3000
```

## Notas
- Requiere internet (usa un broker MQTT público y un generador de QR por URL).
- No guarda datos personales: las preguntas son anónimas.
- Abre el **Moderador** primero y déjalo abierto: es quien conserva la lista.
"# semana_misionera" 
