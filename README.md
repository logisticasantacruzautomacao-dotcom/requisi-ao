# API de Gerenciamento de Peças

API RESTful para gerenciamento de peças/estoque.

## Endpoints

### GET /
- Retorna informações da API

### GET /api/pecas
- Lista todas as peças
- Query params: `categoria`, `fornecedor`, `minPreco`, `maxPreco`

### GET /api/pecas/estoque-baixo
- Lista peças com estoque baixo
- Query param: `limite` (default: 10)

### GET /api/pecas/:id
- Busca peça por ID

### POST /api/pecas
- Cria nova peça
- Body: JSON com dados da peça

### PUT /api/pecas/:id
- Atualiza peça

### DELETE /api/pecas/:id
- Remove peça

## Hospedagem no Railway

### Passos para deploy:

1. **Instalar dependências:**
```bash
npm install