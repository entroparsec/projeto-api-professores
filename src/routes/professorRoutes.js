// importa o framework express
const express = require('express');

// cria um gerenciador de rotas
const router = express.Router();

// importa o controller dos professores
const ProfessorController =
require('../controllers/professorController');

// rota para listar todos os professores
router.get(
    '/professores',
    ProfessorController.listar
);

// rota para buscar um professor pelo id
router.get(
    '/professores/:id',
    ProfessorController.buscar
);

// rota para cadastrar um novo professor
router.post(
    '/professores',
    ProfessorController.criar
);

// rota para atualizar um professor pelo id
router.put(
    '/professores/:id',
    ProfessorController.atualizar
);

// rota para excluir um professor pelo id
router.delete(
    '/professores/:id',
    ProfessorController.excluir
);

// exporta as rotas para serem utilizadas em outros arquivos
module.exports = router;