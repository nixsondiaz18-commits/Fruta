// Servidor Frutix-YA para Render + PostgreSQL (Neon)
// Variables obligatorias: DATABASE_URL y CLAVE
const http = require('http');
const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

const PORT = Number(process.env.PORT || 3000);
const CLAVE = process.env.CLAVE;
const DATABASE_URL = process.env.DATABASE_URL;

if (!CLAVE || CLAVE.length < 16) {
  console.error('Falta CLAVE o tiene menos de 16 caracteres. Configúrala en el entorno.');
  process.exit(1);
}
if (!DATABASE_URL) {
  console.error('Falta DATABASE_URL. Configúrala en el entorno.');
  process.exit(1);
}

const pool = new Pool({ connectionString: DATABASE_URL });
const PUBLIC = new Set(['index.html', 'panel.html', 'styles.css', 'app.js']);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/webp', // Los archivos de imagen incluidos son WebP aunque tengan extensión .jpg/.enc
  '.enc': 'image/webp',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS pedidos (
      id VARCHAR(20) PRIMARY KEY,
      estado VARCHAR(20) NOT NULL DEFAULT 'pendiente'
        CHECK (estado IN ('pendiente', 'confirmado', 'rechazado')),
      nombre VARCHAR(40) NOT NULL,
      codigo VARCHAR(3),
      eta VARCHAR(20),
      fecha TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      total NUMERIC(10,2) NOT NULL CHECK (total > 0 AND total < 10000),
      items JSONB NOT NULL DEFAULT '[]'::jsonb
    )
  `);
}

function send(res, code, body = '', type = 'text/plain; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 20000) {
        reject(new Error('BODY_TOO_LARGE'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try { resolve(JSON.parse(body || '{}')); }
      catch { reject(new Error('INVALID_JSON')); }
    });
    req.on('error', reject);
  });
}

function authorized(req) {
  const supplied = req.headers['x-clave'];
  return typeof supplied === 'string' && supplied === CLAVE;
}

const server = http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;

  if (pathname === '/health') {
    try {
      await pool.query('SELECT 1');
      return send(res, 200, JSON.stringify({ ok: true }), 'application/json; charset=utf-8');
    } catch {
      return send(res, 503, JSON.stringify({ ok: false }), 'application/json; charset=utf-8');
    }
  }

  if (pathname === '/api/pedidos') {
    if (req.method === 'GET') {
      if (!authorized(req)) return send(res, 401, 'No autorizado');
      try {
        const { rows } = await pool.query(
          'SELECT id, estado, nombre, codigo, eta, fecha AS date, total, items FROM pedidos ORDER BY fecha DESC LIMIT 1000'
        );
        const safeRows = rows.map(row => ({ ...row, total: Number(row.total) }));
        return send(res, 200, JSON.stringify(safeRows), 'application/json; charset=utf-8');
      } catch (error) {
        console.error('Error leyendo pedidos:', error.message);
        return send(res, 500, 'No se pudieron leer los pedidos');
      }
    }

    if (req.method !== 'POST' && req.method !== 'PATCH') return send(res, 405, 'Método no permitido');
    if (req.method === 'PATCH' && !authorized(req)) return send(res, 401, 'No autorizado');

    let order;
    try { order = await readJson(req); }
    catch (error) {
      if (!res.headersSent && !res.writableEnded) send(res, error.message === 'BODY_TOO_LARGE' ? 413 : 400, 'Solicitud inválida');
      return;
    }

    if (req.method === 'PATCH') {
      if (!order.id || !['confirmado', 'rechazado'].includes(order.estado)) return send(res, 400, 'Datos inválidos');
      try {
        const result = await pool.query('UPDATE pedidos SET estado = $1 WHERE id = $2', [order.estado, String(order.id).slice(0, 20)]);
        return result.rowCount ? send(res, 200, 'OK') : send(res, 404, 'Pedido no encontrado');
      } catch (error) {
        console.error('Error actualizando pedido:', error.message);
        return send(res, 500, 'No se pudo actualizar');
      }
    }

    const total = Number(order.total);
    if (!order.id || !/^[-A-Z0-9]{1,20}$/i.test(String(order.id)) ||
        !Number.isFinite(total) || total <= 0 || total >= 10000 ||
        !String(order.nombre || '').trim() || !Array.isArray(order.items) ||
        order.items.length < 1 || order.items.length > 50) {
      return send(res, 400, 'Datos del pedido inválidos');
    }
    const items = order.items.map(item => ({
      name: String(item.name || '').trim().slice(0, 80),
      qty: Math.min(Math.max(Number.parseInt(item.qty, 10) || 1, 1), 99)
    })).filter(item => item.name);
    if (!items.length) return send(res, 400, 'El pedido no contiene productos válidos');

    try {
      await pool.query(
        `INSERT INTO pedidos (id, nombre, codigo, eta, total, items)
         VALUES ($1, $2, $3, $4, $5, $6::jsonb)`,
        [String(order.id), String(order.nombre).trim().slice(0, 40),
         /^\d{3}$/.test(String(order.codigo || '')) ? String(order.codigo) : null,
         String(order.eta || '').slice(0, 20), total, JSON.stringify(items)]
      );
      return send(res, 201, 'Pedido guardado');
    } catch (error) {
      if (error.code === '23505') return send(res, 409, 'El pedido ya existe');
      console.error('Error guardando pedido:', error.message);
      return send(res, 500, 'No se pudo guardar el pedido');
    }
  }

  const relative = pathname === '/' ? 'index.html' : decodeURIComponent(pathname.slice(1));
  const isImage = /^img\/[\w.-]+\.(?:jpg|png|webp|enc)$/i.test(relative);
  if (!PUBLIC.has(relative) && !isImage) return send(res, 404, 'No encontrado');

  const fullPath = path.join(__dirname, relative);
  fs.readFile(fullPath, (error, data) => {
    if (error) return send(res, 404, 'No encontrado');
    send(res, 200, data, TYPES[path.extname(relative).toLowerCase()] || 'application/octet-stream');
  });
});

initDb().then(() => {
  server.listen(PORT, '0.0.0.0', () => console.log(`Frutix escuchando en el puerto ${PORT}`));
}).catch(error => {
  console.error('No se pudo inicializar PostgreSQL:', error.message);
  process.exit(1);
});

process.on('SIGTERM', async () => {
  server.close();
  await pool.end();
});
