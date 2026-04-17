
const { getSql, ensureSchema, saveState, response } = require('./_lib/db');

exports.handler = async function handler(event) {
  try {
    const body = JSON.parse(event.body || '{}');
    const workspace = body.workspace || 'necessary';
    const data = body.data || {};
    const sql = getSql();
    await ensureSchema(sql);
    const saved = await saveState(sql, workspace, data);
    return response(200, { ok: true, message: 'Banco salvo no Neon com sucesso.', data: saved });
  } catch (error) {
    return response(500, { ok: false, error: error.message });
  }
};
