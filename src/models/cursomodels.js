const pool = require('../config/database');

async function listartodos() {
  const res = await pool.query('select * from curso order by id');
  return res.rows;
}

async function buscarporid(id) {
  const res = await pool.query('select * from curso where id = $1', [id]);
  return res.rows[0];
}

async function criar(dados) {
  const { nomec, dtaber } = dados;
  const sql = 'insert into curso (nomec, dtaber) values ($1, $2) returning *';
  const res = await pool.query(sql, [nomec, dtaber]);
  return res.rows[0];
}

async function atualizar(id, dados) {
  const { nomec, dtaber } = dados;
  let campos = [];
  let valores = [];
  let contador = 1;

  if (nomec !== undefined) { campos.push(`nomec = $${contador++}`); valores.push(nomec); }
  if (dtaber !== undefined) { campos.push(`dtaber = $${contador++}`); valores.push(dtaber); }

  if (campos.length === 0) return null;
  valores.push(id);
  const sql = `update curso set ${campos.join(', ')} where id = $${contador} returning *`;
  const res = await pool.query(sql, valores);
  return res.rows[0];
}

async function deletar(id) {
  const res = await pool.query('delete from curso where id = $1', [id]);
  return res.rowCount > 0;
}

module.exports = { listartodos, buscarporid, criar, atualizar, deletar };