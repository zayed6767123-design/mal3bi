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

function isAllowedOrigin(originHeader: string | undefined, hostHeader: string | undefined, forwardedHost: string | undefined): boolean {
  if (!originHeader) return true;
  try {
    const originHost = new URL(originHeader).host.toLowerCase();
    const candidates = new Set<string>();
    if (hostHeader) candidates.add(hostHeader.split(',')[0].trim().toLowerCase());
    if (forwardedHost) candidates.add(forwardedHost.split(',')[0].trim().toLowerCase());
    if (candidates.size === 0) return true;
    return candidates.has(originHost);
  } catch {
    return false;
  }
}

function getClientIp(req: http.IncomingMessage): string {
  const fwd = req.headers['x-forwarded-for'];
  const rawFwd = Array.isArray(fwd) ? fwd[0] : fwd;
  if (rawFwd) {
    const first = rawFwd.split(',')[0].trim();
    if (first) return first;
  }
  return req.socket.remoteAddress || 'unknown';
}

async function startServer() {
  const app = express();
  const server = http.createServer(app);
  const roomManager = new RoomManager();
  const aliveSockets = new WeakSet<import('ws').WebSocket>();
  const socketIps = new WeakMap<import('ws').WebSocket, string>();

  app.set('trust proxy', 1);

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, activeRooms: roomManager.getRoomCount() });
  });

  const wss = new WebSocketServer({
    noServer: true,
    maxPayload: MAX_WS_PAYLOAD_BYTES,
  });

  const heartbeatInterval = setInterval(() => {
    for (const ws of wss.clients) {
      if (!aliveSockets.has(ws)) {
        roomManager.handleDisconnect(ws);
        ws.terminate();
        continue;
      }
      aliveSockets.delete(ws);
      try {
        ws.ping();
      } catch {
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

    wss.handleUpgrade(req, socket, head, (ws) => {
      wss.emit('connection', ws, req);
    });
  });

  wss.on('connection', (ws, req) => {
    aliveSockets.add(ws);
    socketIps.set(ws, getClientIp(req));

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
      roomManager.handleDisconnect(ws);
    });

    ws.on('error', () => {
      roomManager.handleDisconnect(ws);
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
