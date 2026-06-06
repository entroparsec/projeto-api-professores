// carrega as variaveis do arquivo .env
require('dotenv').config();

// importa a aplicacao configurada no arquivo app.js
const app = require('./src/app');

// define a porta do servidor
// usa a porta do .env ou 3000 como padrao
const PORT = process.env.PORT || 3000;

// inicia o servidor na porta definida
app.listen(PORT, () => {

    // exibe uma mensagem informando que o servidor esta funcionando
    console.log(
        `Servidor rodando na porta ${PORT}`
    );
});