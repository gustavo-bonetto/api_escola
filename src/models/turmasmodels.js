const pool = require('../config/database');

async function listartodos() {
  const res = await pool.query('select * from turmas order by id');
  return res.rows;
}

async function buscarporid(id) {
  const res = await pool.query('select * from turmas where id = $1', [id]);
  return res.rows[0];
}

async function criar(dados) {
  const { nomet, cursoid, qtd_alu } = dados;
  const sql = 'insert into turmas (nomet, cursoid, qtd_alu) values ($1, $2, $3) returning *';
  const res = await pool.query(sql, [nomet, cursoid, qtd_alu]);
  return res.rows[0];
}

async function atualizar(id, dados) {
  const { nomet, cursoid, qtd_alu } = dados;
  let campos = [];
  let valores = [];
  let contador = 1;

  if (nomet !== undefined) { campos.push(`nomet = $${contador++}`); valores.push(nomet); }
  if (cursoid !== undefined) { campos.push(`cursoid = $${contador++}`); valores.push(cursoid); }
  if (qtd_alu !== undefined) { campos.push(`qtd_alu = $${contador++}`); valores.push(qtd_alu); }

  if (campos.length === 0) return null;
  valores.push(id);
  const sql = `update turmas set ${campos.join(', ')} where id = $${contador} returning *`;
  const res = await pool.query(sql, valores);
  return res.rows[0];
}

async function deletar(id) {
  const res = await pool.query('delete from turmas where id = $1', [id]);
  return res.rowCount > 0;
}

module.exports = { listartodos, buscarporid, criar, atualizar, deletar };