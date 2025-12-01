const mongoose = require('mongoose');

const pecaSchema = new mongoose.Schema({
    codigo: {
        type: String,
        required: true,
        unique: true
    },
    nome: {
        type: String,
        required: true
    },
    descricao: {
        type: String,
        required: true
    },
    quantidade: {
        type: Number,
        required: true,
        min: 0
    },
    preco: {
        type: Number,
        required: true,
        min: 0
    },
    categoria: {
        type: String,
        required: true
    },
    fornecedor: {
        type: String,
        required: true
    },
    dataCadastro: {
        type: Date,
        default: Date.now
    },
    dataAtualizacao: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Peca', pecaSchema);