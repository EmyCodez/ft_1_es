import { FastifyInstance } from 'fastify';

export default async function (app: FastifyInstance) {
  app.get('/game/ping', async () => ({ ok: true, ts: Date.now() }));

  // Websocket example namespace
  app.get('/game/ws', { websocket: true }, (connection /* SocketStream */, req) => {
    connection.socket.on('message', (message) => {
      // echo for now
      connection.socket.send(`echo: ${message}`);
    });
  });
}
