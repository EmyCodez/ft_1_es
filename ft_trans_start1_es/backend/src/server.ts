import Fastify from 'fastify';
import jwt from '@fastify/jwt';
import websocket from '@fastify/websocket';
import dotenv from 'dotenv';
import { dbPlugin } from './plugins/sqlite.js';

dotenv.config();

const app = Fastify({ logger: true });

app.register(jwt, { secret: process.env.JWT_SECRET || 'dev-secret' });
app.register(websocket);
app.register(dbPlugin);

app.register(await import('./routes/auth.js'));
app.register(await import('./routes/game.js'));

const port = Number(process.env.PORT || 3000);
app.listen({ port }).then(() => console.log(`✅ Fastify backend running on http://localhost:${port}`));
