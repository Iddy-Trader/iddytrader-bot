import express from 'express';
import config from './config.js';

export default function createServer(bot) {
  const app = express();

  app.get('/health', (req, res) => {
    const status = bot.getStatus();
    res.json({
      uptime: Math.floor(process.uptime()),
      ws_connection: status.ws_connection,
      last_tick: status.last_tick ?? null,
      last_signal: status.last_signal ?? null,
      dry_run: status.dry_run,
      server_time: new Date().toISOString()
    });
  });

  app.get('/', (req, res) => {
    const status = bot.getStatus();
    const html = `
      <html>
        <head><meta charset="utf-8"><title>IDDY TRADER Status</title></head>
        <body style="font-family:system-ui,Arial;padding:20px;background:#071326;color:#e6eef8">
          <h1>IDDY TRADER status</h1>
          <p>Uptime: ${Math.floor(process.uptime())}s</p>
          <p>WS connection: ${status.ws_connection}</p>
          <p>Dry run: ${status.dry_run}</p>
          <pre style="background:#071a2a;padding:12px;border-radius:8px;color:#88f">${JSON.stringify({ last_tick: status.last_tick, last_signal: status.last_signal }, null, 2)}</pre>
        </body>
      </html>`;
    res.set('Content-Type', 'text/html').send(html);
  });

  const server = app.listen(config.HEALTH_PORT, () => {
    console.log(`Health server listening on port ${config.HEALTH_PORT}`);
  });

  return server;
}
