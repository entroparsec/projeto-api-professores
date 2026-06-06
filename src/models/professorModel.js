// importa a conexao com o banco de dados
const conexao = require('../database/conexao');

// classe responsavel pelas operacoes no banco
class ProfessorModel {

    // lista todos os professores cadastrados
    static async listarTodos() {

        // executa a consulta sql
        const [rows] = await conexao.query(
            'SELECT * FROM professores'
        );

        // retorna os registros encontrados
        return rows;
    }

    // busca um professor pelo id
    static async buscarPorId(id) {

        // executa a consulta filtrando pelo id
        const [rows] = await conexao.query(
            'SELECT * FROM professores WHERE id = ?',
            [id]
        );

        // retorna apenas o primeiro resultado encontrado
        return rows[0];
    }

    // cadastra um novo professor
    static async criar(professor) {

        // extrai os dados recebidos
        const { nome, disciplina, email, salario } = professor;

        // executa o comando de insercao
        const [resultado] = await conexao.query(
            `INSERT INTO professores
            (nome, disciplina, email, salario)
            VALUES (?, ?, ?, ?)`,
            [nome, disciplina, email, salario]
        );

        // retorna o resultado da insercao
        return resultado;
    }

    // atualiza os dados de um professor
    static async atualizar(id, professor) {

        // extrai os novos dados recebidos
        const { nome, disciplina, email, salario } = professor;

        // executa o comando de atualizacao
        const [resultado] = await conexao.query(
            `UPDATE professores
            SET nome = ?,
                disciplina = ?,
                email = ?,
                salario = ?
            WHERE id = ?`,
            [nome, disciplina, email, salario, id]
        );

        // retorna o resultado da atualizacao
        return resultado;
    }

    // remove um professor pelo id
    static async excluir(id) {

        // executa o comando de exclusao
        const [resultado] = await conexao.query(
            'DELETE FROM professores WHERE id = ?',
            [id]
        );

        // retorna o resultado da exclusao
        return resultado;
    }
}

// exporta a classe para ser utilizada em outros arquivos
module.exports = ProfessorModel;