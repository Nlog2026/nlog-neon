
const { getSql, ensureSchema, response } = require('./_lib/db');

exports.handler = async function handler() {
  try {
    const sql = getSql();
    await ensureSchema(sql);
    const ping = await sql`select now() as now`;
    return response(200, { ok: true, message: 'Neon conectado com sucesso.', serverTime: ping[0].now });
  } catch (error) {
    return response(500, { ok: false, error: error.message });
  }
};
