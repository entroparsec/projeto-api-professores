// importa o framework express
const express = require('express');

// cria a aplicacao express
const app = express();

// importa o arquivo de rotas dos professores
const professorRoutes =
require('./routes/professorRoutes');

// permite receber e enviar dados em formato json
app.use(express.json());

// define o prefixo /api para todas as rotas dos professores
app.use('/api', professorRoutes);

// exporta a aplicacao para ser utilizada em outros arquivos
module.exports = app;