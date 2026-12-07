const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { createEngine } = require('./lib/create-engine');

const HOST = process.env.HOST || '0.0.0.0';
const PORT = Number(process.env.PORT || 4173);
const MAX_BODY_BYTES = 4096;
const indexHtml = fs.readFileSync(path.join(__dirname, 'index.html'));
const engine = createEngine();

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  response.end(JSON.stringify(data));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    let tooLarge = false;
    request.setEncoding('utf8');
    request.on('data', chunk => {
      if (tooLarge) return;
      body += chunk;
      if (Buffer.byteLength(body) > MAX_BODY_BYTES) {
        tooLarge = true;
        reject(Object.assign(new Error('Request body is too large.'), { statusCode: 413 }));
      }
    });
    request.on('end', () => {
      if (tooLarge) return;
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(Object.assign(new Error('Request body must be valid JSON.'), { statusCode: 400 }));
      }
    });
    request.on('error', reject);
  });
}

const server = http.createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  if (request.method === 'GET' && (pathname === '/' || pathname === '/index.html')) {
    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    });
    response.end(indexHtml);
    return;
  }

  if (pathname === '/api/generate' && request.method === 'POST') {
    try {
      const payload = await readJson(request);
      if (!payload || typeof payload !== 'object' || typeof payload.seed !== 'string' || payload.seed.trim().length === 0 || payload.seed.length > 80) {
        sendJson(response, 400, { error: 'Seed must contain between 1 and 80 characters.' });
        return;
      }
      const polylines = engine.main(payload.seed.trim());
      const svg = engine.draw_svg(polylines);
      response.writeHead(200, {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff'
      });
      response.end(svg);
    } catch (error) {
      if (!response.headersSent) {
        sendJson(response, error.statusCode || 400, { error: error.message || 'Invalid request.' });
      }
    }
    return;
  }

  if (pathname === '/api/generate') {
    response.setHeader('Allow', 'POST');
    sendJson(response, 405, { error: 'Method not allowed.' });
    return;
  }

  sendJson(response, 404, { error: 'Not found.' });
});

server.listen(PORT, HOST, () => {
  console.log(`fishdraw preview listening on http://${HOST}:${PORT}`);
});
