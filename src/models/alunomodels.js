const pool = require('../config/database');

async function listartodos() {
  const res = await pool.query('select * from aluno order by rm');
  return res.rows;
}

async function buscarporrm(rm) {
  const res = await pool.query('select * from aluno where rm = $1', [rm]);
  return res.rows[0];
}

async function buscarpornome(nome) {
  const sql = 'select * from aluno where nome ilike $1';
  const res = await pool.query(sql, [`%${nome}%`]);
  return res.rows;
}

async function criar(dados) {
  const { nome, email, tel, turma } = dados;
  const sql = 'insert into aluno (nome, email, tel, turma) values ($1, $2, $3, $4) returning *';
  const res = await pool.query(sql, [nome, email, tel, turma]);
  return res.rows[0];
}

async function atualizar(rm, dados) {
  const { nome, email, tel, turma } = dados;
  let campos = [];
  let valores = [];
  let contador = 1;

  if (nome !== undefined) { campos.push(`nome = $${contador++}`); valores.push(nome); }
  if (email !== undefined) { campos.push(`email = $${contador++}`); valores.push(email); }
  if (tel !== undefined) { campos.push(`tel = $${contador++}`); valores.push(tel); }
  if (turma !== undefined) { campos.push(`turma = $${contador++}`); valores.push(turma); }

  if (campos.length === 0) return null;
  valores.push(rm);
  const sql = `update aluno set ${campos.join(', ')} where rm = $${contador} returning *`;
  const res = await pool.query(sql, valores);
  return res.rows[0];
}

async function deletar(rm) {
  const res = await pool.query('delete from aluno where rm = $1', [rm]);
  return res.rowCount > 0;
}

module.exports = { listartodos, buscarporrm, buscarpornome, criar, atualizar, deletar };