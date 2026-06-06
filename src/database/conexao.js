// importa a biblioteca mysql2 com suporte a promises
const mysql = require('mysql2/promise');

// carrega as variaveis do arquivo .env
require('dotenv').config();

// cria um pool de conexoes com o banco de dados
const conexao = mysql.createPool({

    // endereco do servidor mysql
    host: process.env.DB_HOST,

    // usuario do banco de dados
    user: process.env.DB_USER,

    // senha do usuario do banco
    password: process.env.DB_PASSWORD,

    // nome do banco de dados
    database: process.env.DB_NAME
});

// exporta a conexao para ser utilizada em outros arquivos
module.exports = conexao;