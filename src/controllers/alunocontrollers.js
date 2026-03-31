const alunomodel = require('../models/alunomodels');

async function listartodos(req, res) {
  try {
    const alunos = await alunomodel.listartodos();
    res.status(200).json(alunos);
  } catch (erro) {
    res.status(500).json({ mensagem: 'erro ao listar aluno', erro: erro.message });
  }
}

async function buscarporrm(req, res) {
  try {
    const rm = parseInt(req.params.rm);
    const aluno = await alunomodel.buscarporrm(rm);
    if (!aluno) return res.status(404).json({ mensagem: 'aluno não encontrado' });
    res.status(200).json(aluno);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
}

async function buscarpornome(req, res) {
  try {
    const { nome } = req.params;
    const alunos = await alunomodel.buscarpornome(nome);
    if (alunos.length > 0) {
      res.status(200).json(alunos);
    } else {
      res.status(404).json({ mensagem: `nenhum aluno encontrado: ${nome}` });
    }
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
}

async function criar(req, res) {
  try {
    const { nome, email, tel, turma } = req.body;
    const novo = await alunomodel.criar({ nome, email, tel, turma });
    res.status(201).json(novo);
  } catch (erro) {
    if (erro.code === '23505') return res.status(409).json({ mensagem: 'email duplicado' });
    res.status(500).json({ mensagem: 'erro ao criar aluno', erro: erro.message });
  }
}

async function atualizar(req, res) {
  try {
    const rm = parseInt(req.params.rm);
    const atualizado = await alunomodel.atualizar(rm, req.body);
    if (!atualizado) return res.status(404).json({ mensagem: 'aluno não encontrado' });
    res.status(200).json(atualizado);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
}

async function deletar(req, res) {
  try {
    const rm = parseInt(req.params.rm);
    const deletado = await alunomodel.deletar(rm);
    if (!deletado) return res.status(404).json({ mensagem: 'aluno não encontrado' });
    res.status(200).json({ mensagem: 'aluno removido com sucesso' });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
}

module.exports = { listartodos, buscarporrm, buscarpornome, criar, atualizar, deletar };