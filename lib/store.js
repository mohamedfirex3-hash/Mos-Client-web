const catalog = require('../catalog.json');
const prefix = 'mos:downloads:v1';
const versions = new Set(catalog.map(item => item.game));

async function redis(path, command) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error('Storage not configured');
  const response = await fetch(url.replace(/\/$/, '') + path, {
    method: 'POST',
    headers: {Authorization: 'Bearer ' + token, 'Content-Type': 'application/json'},
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(3500)
  });
  if (!response.ok) throw new Error('Storage unavailable');
  const data = await response.json();
  if (data.error || (Array.isArray(data) && data.some(item => item.error))) throw new Error('Storage error');
  return data;
}

async function record(game, visitor) {
  const script = "redis.call('SADD',KEYS[1],ARGV[1]); redis.call('INCR',KEYS[2]); redis.call('HINCRBY',KEYS[3],ARGV[2],1); return 1";
  await redis('', ['EVAL', script, 3, prefix + ':visitors', prefix + ':total', prefix + ':versions', visitor, game]);
}

async function stats() {
  const result = await redis('/pipeline', [
    ['SCARD', prefix + ':visitors'],
    ['GET', prefix + ':total'],
    ['HMGET', prefix + ':versions', ...catalog.map(item => item.game)]
  ]);
  const counts = Object.fromEntries(catalog.map((item, i) => [item.game, Number(result[2].result?.[i] || 0)]));
  const ranked = Object.entries(counts).sort((a,b) => b[1] - a[1]);
  return {available:true, users:Number(result[0].result || 0), total:Number(result[1].result || 0),
    popular:ranked[0]?.[1] ? ranked[0][0] : null, counts};
}
module.exports = {catalog, versions, record, stats};
