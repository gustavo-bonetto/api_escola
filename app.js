// ============================================================
// APP.JS - Arquivo Principal da Aplicação (PostgreSQL)
// ============================================================

// Carregar variáveis de ambiente
require('dotenv').config();

// Importar o Express
const express = require('express');
const app = express();
const PORT = 3000;

// ============================================================
// MIDDLEWARES
// ============================================================

// Middleware para processar JSON no body das requisições
app.use(express.json());

// ============================================================
// IMPORTAR ROTAS
// ============================================================

// Importar as rotas do sistema escolar
const alunoroutes = require('./src/routes/alunoroutes');
const cursoroutes = require('./src/routes/cursoroutes');
const turmasroutes = require('./src/routes/turmasroutes');

// ============================================================
// REGISTRAR ROTAS
// ============================================================

// Registro dos prefixos das rotas
app.use('/aluno', alunoroutes);
app.use('/curso', cursoroutes);
app.use('/turmas', turmasroutes);

// ============================================================
// ROTA RAIZ (Boas-vindas)
// ============================================================

app.get('/', (req, res) => {
  res.json({ 
    mensagem: 'API Escola - Sistema de Gestão Escolar',
    versao: '3.0',
    banco: 'PostgreSQL',
    arquitetura: 'MVC',
    entidades: {
      aluno: 'GET /aluno',
      curso: 'GET /curso',
      turmas: 'GET /turmas'
    }
  });
});

// ============================================================
// INICIAR O SERVIDOR
// ============================================================

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 Servidor rodando!');
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`💾 Banco de Dados: PostgreSQL`);
  console.log(`🏗️  Arquitetura: MVC (Model-View-Controller)`);
  console.log('='.repeat(50));
  console.log('📋 Endpoints Principais:');
  console.log(`   ALUNOS:  http://localhost:${PORT}/aluno`);
  console.log(`   CURSOS:  http://localhost:${PORT}/curso`);
  console.log(`   TURMAS:  http://localhost:${PORT}/turmas`);
  console.log('='.repeat(50));
});