const cursomodel = require('../models/cursomodels');

async function listartodos(req, res) {
  try {
    const cursos = await cursomodel.listartodos();
    res.status(200).json(cursos);
  } catch (erro) {
    res.status(500).json({ mensagem: 'erro ao listar curso', erro: erro.message });
  }
}

async function buscarporid(req, res) {
  try {
    const id = parseInt(req.params.id);
    const curso = await cursomodel.buscarporid(id);
    if (!curso) return res.status(404).json({ mensagem: 'curso não encontrado' });
    res.status(200).json(curso);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
}

async function criar(req, res) {
  try {
    const { nomec, dtaber } = req.body;
    const novo = await cursomodel.criar({ nomec, dtaber });
    res.status(201).json(novo);
  } catch (erro) {
    res.status(500).json({ mensagem: 'erro ao criar curso', erro: erro.message });
  }
}

async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const atualizado = await cursomodel.atualizar(id, req.body);
    if (!atualizado) return res.status(404).json({ mensagem: 'curso não encontrado' });
    res.status(200).json(atualizado);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
}

async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const deletado = await cursomodel.deletar(id);
    if (!deletado) return res.status(404).json({ mensagem: 'curso não encontrado' });
    res.status(200).json({ mensagem: 'curso removido com sucesso' });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
}

module.exports = { listartodos, buscarporid, criar, atualizar, deletar };