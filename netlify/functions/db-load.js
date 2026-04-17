
const { getSql, ensureSchema, loadState, response } = require('./_lib/db');

exports.handler = async function handler(event) {
  try {
    const body = JSON.parse(event.body || '{}');
    const workspace = body.workspace || 'necessary';
    const sql = getSql();
    await ensureSchema(sql);
    const data = await loadState(sql, workspace);
    return response(200, { ok: true, data });
  } catch (error) {
    return response(500, { ok: false, error: error.message });
  }
};
