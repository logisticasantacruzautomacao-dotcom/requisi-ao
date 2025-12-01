const Peca = require('../models/Peca');

// Criar nova peça
exports.criarPeca = async (req, res) => {
    try {
        const peca = new Peca({
            ...req.body,
            dataCadastro: new Date(),
            dataAtualizacao: new Date()
        });

        const novaPeca = await peca.save();
        res.status(201).json({
            success: true,
            data: novaPeca,
            message: 'Peça criada com sucesso!'
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

// Listar todas as peças
exports.listarPecas = async (req, res) => {
    try {
        const { categoria, fornecedor, minPreco, maxPreco } = req.query;
        const filtro = {};

        if (categoria) filtro.categoria = categoria;
        if (fornecedor) filtro.fornecedor = fornecedor;
        if (minPreco || maxPreco) {
            filtro.preco = {};
            if (minPreco) filtro.preco.$gte = Number(minPreco);
            if (maxPreco) filtro.preco.$lte = Number(maxPreco);
        }

        const pecas = await Peca.find(filtro).sort({ dataCadastro: -1 });

        res.json({
            success: true,
            count: pecas.length,
            data: pecas
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Buscar peça por ID
exports.buscarPecaPorId = async (req, res) => {
    try {
        const peca = await Peca.findById(req.params.id);

        if (!peca) {
            return res.status(404).json({
                success: false,
                error: 'Peça não encontrada'
            });
        }

        res.json({
            success: true,
            data: peca
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Atualizar peça
exports.atualizarPeca = async (req, res) => {
    try {
        const peca = await Peca.findByIdAndUpdate(
            req.params.id,
            {
                ...req.body,
                dataAtualizacao: new Date()
            },
            { new: true, runValidators: true }
        );

        if (!peca) {
            return res.status(404).json({
                success: false,
                error: 'Peça não encontrada'
            });
        }

        res.json({
            success: true,
            data: peca,
            message: 'Peça atualizada com sucesso!'
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

// Deletar peça
exports.deletarPeca = async (req, res) => {
    try {
        const peca = await Peca.findByIdAndDelete(req.params.id);

        if (!peca) {
            return res.status(404).json({
                success: false,
                error: 'Peça não encontrada'
            });
        }

        res.json({
            success: true,
            message: 'Peça deletada com sucesso!'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Relatório de estoque baixo
exports.relatorioEstoqueBaixo = async (req, res) => {
    try {
        const limite = req.query.limite || 10;

        const pecas = await Peca.find({
            quantidade: { $lte: limite }
        }).sort({ quantidade: 1 });

        res.json({
            success: true,
            count: pecas.length,
            limite: limite,
            data: pecas
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};