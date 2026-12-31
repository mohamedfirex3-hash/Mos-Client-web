const {randomUUID} = require('node:crypto');
const {catalog, record} = require('../lib/store');
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {res.setHeader('Allow','GET'); return res.status(405).end();}
  const game = new URL(req.url, 'https://localhost').searchParams.get('version');
  const item = catalog.find(entry => entry.game === game);
  if (!item) return res.status(404).end('Unknown version');
  const match = (req.headers.cookie || '').match(/(?:^|;\s*)mos_visitor=([0-9a-f-]{36})(?:;|$)/i);
  const visitor = match ? match[1] : randomUUID();
  try {
    await record(game, visitor);
    if (!match) res.setHeader('Set-Cookie', 'mos_visitor=' + visitor + '; Path=/; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax');
  } catch {
    // Downloads remain available if the statistics service is not configured.
  }
  res.setHeader('Location', '/downloads/' + encodeURIComponent(item.file));
  return res.status(302).end();
};
