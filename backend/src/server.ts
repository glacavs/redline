import express from 'express';
import cors from 'cors';
import { WebSocketServer } from 'ws';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.status(200).send('ok'));

const server = app.listen(8080, () => {
  console.log('HTTP listening on http://localhost:8080');
});

// Simple WS echo server at /ws
const wss = new WebSocketServer({ server, path: '/ws' });
wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ type: 'welcome', ts: Date.now() }));
  ws.on('message', (data) => {
    wss.clients.forEach(client => {
      if (client.readyState === 1) {
        client.send(JSON.stringify({ type: 'echo', ts: Date.now(), payload: data.toString() }));
      }
    });
  });
});
