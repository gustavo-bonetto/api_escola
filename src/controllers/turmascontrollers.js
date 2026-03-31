const turmasmodel = require('../models/turmasmodels');

async function listartodos(req, res) {
  try {
    const turmas = await turmasmodel.listartodos();
    res.status(200).json(turmas);
  } catch (erro) {
    res.status(500).json({ mensagem: 'erro ao listar turmas', erro: erro.message });
  }
}

async function buscarporid(req, res) {
  try {
    const id = parseInt(req.params.id);
    const turma = await turmasmodel.buscarporid(id);
    if (!turma) return res.status(404).json({ mensagem: 'turma não encontrada' });
    res.status(200).json(turma);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
}

async function criar(req, res) {
  try {
    const { nomet, cursoid, qtd_alu } = req.body;
    const novo = await turmasmodel.criar({ nomet, cursoid, qtd_alu });
    res.status(201).json(novo);
  } catch (erro) {
    res.status(500).json({ mensagem: 'erro ao criar turma', erro: erro.message });
  }
}

async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const atualizado = await turmasmodel.atualizar(id, req.body);
    if (!atualizado) return res.status(404).json({ mensagem: 'turma não encontrada' });
    res.status(200).json(atualizado);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
}

async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const deletado = await turmasmodel.deletar(id);
    if (!deletado) return res.status(404).json({ mensagem: 'turma não encontrada' });
    res.status(200).json({ mensagem: 'turma removida com sucesso' });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
}

module.exports = { listartodos, buscarporid, criar, atualizar, deletar };