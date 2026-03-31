require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.db_user,
  host: process.env.db_host,
  database: process.env.db_name,
  password: process.env.db_password,
  port: parseInt(process.env.db_port),
});

pool.connect((erro, client, release) => {
  if (erro) {
    console.error('❌ erro ao conectar ao postgresql:', erro.message);
  } else {
    console.log('✅ banco de dados conectado e pronto para uso!');
    release();
  }
});

module.exports = pool;