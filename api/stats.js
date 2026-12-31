const {stats} = require('../lib/store');
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {res.setHeader('Allow','GET'); return res.status(405).end();}
  try {return res.status(200).json(await stats());}
  catch {return res.status(200).json({available:false});}
};
