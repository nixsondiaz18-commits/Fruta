# FRUTIX-YA — publicación en Internet

Esta versión conserva la tienda, el carrito, WhatsApp y el panel administrativo, y cambia el almacenamiento de pedidos de `pedidos.json` a PostgreSQL para que los pedidos sobrevivan a los reinicios y despliegues.

## Requisitos
- Node.js 20 o superior.
- Una base PostgreSQL (por ejemplo, Neon).
- Un servicio web Node.js (por ejemplo, Render).

## Variables de entorno
Configurar en el panel del proveedor (no publicar secretos en GitHub):
- `DATABASE_URL`: cadena de conexión PostgreSQL de Neon. Usar la cadena pooled si Neon la ofrece.
- `CLAVE`: contraseña larga y aleatoria para entrar al panel ` /panel.html ` (mínimo 16 caracteres).
- `PORT`: Render la define automáticamente; no hace falta configurarla manualmente.

## Render
- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`
- Health check path: `/health`

El servidor crea automáticamente la tabla `pedidos` al iniciar si todavía no existe.

## Desarrollo local
1. `npm install`
2. Crear `.env` usando `.env.example` como referencia y completar `DATABASE_URL` y `CLAVE`.
3. En PowerShell: `$env:DATABASE_URL="..."; $env:CLAVE="..."; npm start`
4. Abrir `http://localhost:3000`.

No subir `.env`, contraseñas ni `node_modules` al repositorio.

## Panel administrativo
Abrir `https://TU-SERVICIO.onrender.com/panel.html` e ingresar el valor configurado en `CLAVE`.

## Nota sobre imágenes
Los archivos de producto incluidos tienen contenido WebP aunque algunos nombres terminen en `.enc` o `.jpg`. El servidor ahora responde `image/webp` para esos archivos.
