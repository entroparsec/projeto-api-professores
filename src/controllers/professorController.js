// importa o model responsavel pelas operacoes no banco
const ProfessorModel = require('../models/professorModel');

// classe responsavel por controlar as requisicoes da api
class ProfessorController {

    // lista todos os professores
    static async listar(req, res) {

        try {

            // busca todos os professores no banco
            const professores =
                await ProfessorModel.listarTodos();

            // retorna os professores em formato json
            return res.status(200).json(professores);

        } catch (erro) {

            // retorna erro interno do servidor
            return res.status(500).json({
                erro: erro.message
            });
        }
    }

    // busca um professor pelo id
    static async buscar(req, res) {

        try {

            // captura o id enviado na url
            const { id } = req.params;

            // busca o professor no banco
            const professor =
                await ProfessorModel.buscarPorId(id);

            // verifica se o professor existe
            if (!professor) {

                return res.status(404).json({
                    mensagem: 'Professor não encontrado'
                });
            }

            // retorna os dados do professor
            return res.status(200).json(professor);

        } catch (erro) {

            // retorna erro interno do servidor
            return res.status(500).json({
                erro: erro.message
            });
        }
    }

    // cadastra um novo professor
    static async criar(req, res) {

        try {

            // captura os dados enviados no corpo da requisicao
            const { nome, disciplina, email, salario } = req.body;

            // verifica se todos os campos foram preenchidos
            if (!nome || !disciplina || !email || !salario) {

                return res.status(400).json({
                    mensagem: 'Todos os campos são obrigatórios'
                });
            }

            // envia os dados para o model realizar o cadastro
            const resultado =
                await ProfessorModel.criar({
                    nome,
                    disciplina,
                    email,
                    salario
                });

            // retorna mensagem de sucesso e o id gerado
            return res.status(201).json({
                mensagem: 'Professor cadastrado com sucesso',
                id: resultado.insertId
            });

        } catch (erro) {

            // retorna erro interno do servidor
            return res.status(500).json({
                erro: erro.message
            });
        }
    }

    // atualiza os dados de um professor
    static async atualizar(req, res) {

        try {

            // captura o id enviado na url
            const { id } = req.params;

            // verifica se o professor existe
            const professor =
                await ProfessorModel.buscarPorId(id);

            if (!professor) {

                return res.status(404).json({
                    mensagem: 'Professor não encontrado'
                });
            }

            // atualiza os dados do professor
            const resultado =
                await ProfessorModel.atualizar(
                    id,
                    req.body
                );

            // retorna mensagem de sucesso
            return res.status(200).json({
                mensagem: 'Professor atualizado com sucesso',
                resultado
            });

        } catch (erro) {

            // retorna erro interno do servidor
            return res.status(500).json({
                erro: erro.message
            });
        }
    }

    // exclui um professor
    static async excluir(req, res) {

        try {

            // captura o id enviado na url
            const { id } = req.params;

            // verifica se o professor existe
            const professor =
                await ProfessorModel.buscarPorId(id);

            if (!professor) {

                return res.status(404).json({
                    mensagem: 'Professor não encontrado'
                });
            }

            // remove o professor do banco
            await ProfessorModel.excluir(id);

            // retorna mensagem de sucesso
            return res.status(200).json({
                mensagem: 'Professor removido com sucesso'
            });

        } catch (erro) {

            // retorna erro interno do servidor
            return res.status(500).json({
                erro: erro.message
            });
        }
    }
}

// exporta a classe para ser utilizada nas rotas
module.exports = ProfessorController;