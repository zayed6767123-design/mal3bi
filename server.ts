import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { WebSocketServer } from 'ws';
import { RoomManager } from './server/roomManager';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';
const WS_PATH = '/ws/rooms';
const MAX_WS_PAYLOAD_BYTES = 8 * 1024;
const MAX_WS_CONNECTIONS = 1000;
const MAX_WS_CONNECTIONS_PER_IP = 12;

function parseTrustProxyHops(raw: string | undefined): number {
  if (raw === undefined || raw.trim() === '') return 1;
  const n = Number(raw);
  if (!Number.isFinite(n) || !Number.isInteger(n) || n < 0) return 1;
  return Math.min(n, 10);
}

const TRUST_PROXY_HOPS = parseTrustProxyHops(process.env.TRUST_PROXY_HOPS);
const ALLOWED_ORIGINS = new Set(
  (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
);

function isAllowedOrigin(originHeader: string | undefined, hostHeader: string | undefined, forwardedHost: string | undefined): boolean {
  if (!originHeader) return true;
  try {
    const originHost = new URL(originHeader).host.toLowerCase();
    if (ALLOWED_ORIGINS.size > 0) {
      return ALLOWED_ORIGINS.has(originHost);
    }
    const candidates = new Set<string>();
    if (hostHeader) candidates.add(hostHeader.split(',')[0].trim().toLowerCase());
    if (forwardedHost) candidates.add(forwardedHost.split(',')[0].trim().toLowerCase());
    if (candidates.size === 0) return true;
    return candidates.has(originHost);
  } catch {
    return false;
  }
}

/**
 * Extracts client IP from the rightmost trusted proxy hop in X-Forwarded-For
 * (avoiding client-spoofed leftmost entries and avoiding collapsing all users to proxy remoteAddress).
 */
export function getClientIp(
  headers: http.IncomingHttpHeaders,
  remoteAddress: string | undefined,
  hops = TRUST_PROXY_HOPS
): string {
  if (hops > 0) {
    const fwd = headers['x-forwarded-for'];
    const rawFwd = Array.isArray(fwd) ? fwd.join(',') : fwd;
    if (rawFwd) {
      const parts = rawFwd
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);
      if (parts.length > 0) {
        const idx = Math.max(0, parts.length - hops);
        return parts[idx];
      }
    }
  }
  return remoteAddress || 'unknown';
}

async function startServer() {
  const app = express();
  const server = http.createServer(app);
  const roomManager = new RoomManager();
  const aliveSockets = new WeakSet<import('ws').WebSocket>();
  const socketIps = new WeakMap<import('ws').WebSocket, string>();
  const releasedSockets = new WeakSet<import('ws').WebSocket>();
  const activeConnsByIp = new Map<string, number>();

  app.set('trust proxy', TRUST_PROXY_HOPS);

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, activeRooms: roomManager.getRoomCount() });
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  const wss = new WebSocketServer({
    noServer: true,
    maxPayload: MAX_WS_PAYLOAD_BYTES,
  });

  const releaseSocket = (ws: import('ws').WebSocket) => {
    if (releasedSockets.has(ws)) return;
    releasedSockets.add(ws);
    const ip = socketIps.get(ws);
    if (ip) {
      const next = (activeConnsByIp.get(ip) || 1) - 1;
      if (next <= 0) activeConnsByIp.delete(ip);
      else activeConnsByIp.set(ip, next);
    }
    roomManager.handleDisconnect(ws);
  };

  const heartbeatInterval = setInterval(() => {
    for (const ws of wss.clients) {
      if (!aliveSockets.has(ws)) {
        releaseSocket(ws);
        ws.terminate();
        continue;
      }
      aliveSockets.delete(ws);
      try {
        ws.ping();
      } catch {
        releaseSocket(ws);
        ws.terminate();
      }
    }
  }, 15_000);
  heartbeatInterval.unref?.();

  server.on('upgrade', (req, socket, head) => {
    let pathname = '';
    try {
      pathname = new URL(req.url || '', 'http://localhost').pathname;
    } catch {
      socket.destroy();
      return;
    }

    if (pathname !== WS_PATH) {
      socket.destroy();
      return;
    }

    const forwardedHost = Array.isArray(req.headers['x-forwarded-host'])
      ? req.headers['x-forwarded-host'][0]
      : req.headers['x-forwarded-host'];

    if (!isAllowedOrigin(req.headers.origin, req.headers.host, forwardedHost)) {
      socket.write('HTTP/1.1 403 Forbidden\r\n\r\n');
      socket.destroy();
      return;
    }

    const clientIp = getClientIp(req.headers, req.socket.remoteAddress, TRUST_PROXY_HOPS);
    const ipCount = activeConnsByIp.get(clientIp) || 0;
    const perIpCap = clientIp === 'unknown' ? 40 : MAX_WS_CONNECTIONS_PER_IP;
    if (wss.clients.size >= MAX_WS_CONNECTIONS || ipCount >= perIpCap) {
      socket.write('HTTP/1.1 429 Too Many Requests\r\n\r\n');
      socket.destroy();
      return;
    }

    wss.handleUpgrade(req, socket, head, (ws) => {
      wss.emit('connection', ws, req);
    });
  });

  wss.on('connection', (ws, req) => {
    const clientIp = getClientIp(req.headers, req.socket.remoteAddress, TRUST_PROXY_HOPS);
    aliveSockets.add(ws);
    socketIps.set(ws, clientIp);
    activeConnsByIp.set(clientIp, (activeConnsByIp.get(clientIp) || 0) + 1);

    ws.on('pong', () => {
      aliveSockets.add(ws);
    });

    ws.on('message', (data, isBinary) => {
      aliveSockets.add(ws);
      if (isBinary) return;
      const text = typeof data === 'string' ? data : data.toString('utf8');
      roomManager.handleMessage(ws, text, socketIps.get(ws) || 'unknown');
    });

    ws.on('close', () => {
      releaseSocket(ws);
    });

    ws.on('error', () => {
      releaseSocket(ws);
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Malabi server listening on http://0.0.0.0:${PORT} (WS: ${WS_PATH})`);
  });

  const shutdown = () => {
    clearInterval(heartbeatInterval);
    roomManager.dispose();
    wss.close();
    server.close(() => process.exit(0));
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
