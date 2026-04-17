
const { neon } = require('@neondatabase/serverless');

const EMPTY_DB = {
  fretes: [],
  clientes: [],
  motoristas: [],
  financeiro: [],
  meta: { updatedAt: null }
};

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL não configurada. Defina a variável no Netlify.');
  }
  return neon(url);
}

async function ensureSchema(sql) {
  await sql`
    create table if not exists app_state (
      workspace text primary key,
      payload jsonb not null default '{}'::jsonb,
      updated_at timestamptz not null default now()
    )
  `;
}

async function loadState(sql, workspace) {
  const rows = await sql`select payload, updated_at from app_state where workspace = ${workspace} limit 1`;
  if (!rows.length) return { ...EMPTY_DB };
  const payload = rows[0].payload || {};
  return {
    fretes: Array.isArray(payload.fretes) ? payload.fretes : [],
    clientes: Array.isArray(payload.clientes) ? payload.clientes : [],
    motoristas: Array.isArray(payload.motoristas) ? payload.motoristas : [],
    financeiro: Array.isArray(payload.financeiro) ? payload.financeiro : [],
    meta: {
      ...(payload.meta || {}),
      updatedAt: rows[0].updated_at || new Date().toISOString()
    }
  };
}

async function saveState(sql, workspace, data) {
  const payload = {
    fretes: Array.isArray(data.fretes) ? data.fretes : [],
    clientes: Array.isArray(data.clientes) ? data.clientes : [],
    motoristas: Array.isArray(data.motoristas) ? data.motoristas : [],
    financeiro: Array.isArray(data.financeiro) ? data.financeiro : [],
    meta: {
      ...(data.meta || {}),
      updatedAt: new Date().toISOString()
    }
  };
  await sql`
    insert into app_state (workspace, payload, updated_at)
    values (${workspace}, ${JSON.stringify(payload)}::jsonb, now())
    on conflict (workspace)
    do update set payload = excluded.payload, updated_at = now()
  `;
  return payload;
}

function response(statusCode, body) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body)
  };
}

module.exports = { getSql, ensureSchema, loadState, saveState, response };
