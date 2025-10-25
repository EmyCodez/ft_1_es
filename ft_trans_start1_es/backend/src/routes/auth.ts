import { FastifyInstance } from 'fastify';

export default async function (app: FastifyInstance) {
  app.post('/auth/register', async (req, rep) => {
    const { email, password } = req.body as any;
    if (!email || !password) return rep.status(400).send({ error: 'email & password required' });
    const pwHash = await (await import('../utils/hash.js')).hashPassword(password);
    try {
      const stmt = app.db.prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)');
      const info = stmt.run(email, pwHash);
      return { id: info.lastInsertRowid, email };
    } catch (e) {
      return rep.status(400).send({ error: 'user exists' });
    }
  });

  app.post('/auth/login', async (req, rep) => {
    const { email, password, token } = req.body as any;
    const row = app.db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!row) return rep.status(401).send({ error: 'invalid credentials' });
    const ok = await (await import('../utils/hash.js')).verifyPassword(password, row.password_hash);
    if (!ok) return rep.status(401).send({ error: 'invalid credentials' });
    // If user has 2FA secret set, require token
    if (row.twofa_secret) {
      if (!token) return rep.status(401).send({ error: '2fa token required' });
      const ok2 = (await import('../utils/totp.js')).verifyTwoFactor(token, row.twofa_secret);
      if (!ok2) return rep.status(401).send({ error: 'invalid 2fa token' });
    }
    const jwt = app.jwt.sign({ id: row.id, email: row.email });
    return { token: jwt };
  });

  app.get('/auth/2fa/setup', async (req, rep) => {
    const userId = Number((req.query as any).userId || 0);
    if (!userId) return rep.status(400).send({ error: 'userId required' });
    const { secret, uri } = (await import('../utils/totp.js')).generateTwoFactorSecret('user-' + userId);
    // store secret for demo purpose
    app.db.prepare('UPDATE users SET twofa_secret = ? WHERE id = ?').run(secret, userId);
    const qr = await (await import('../utils/totp.js')).generateQrDataUrl(uri);
    return { secret, uri, qr };
  });
}
