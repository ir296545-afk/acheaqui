# API do Assistente AcheAqui

A API usa Node.js nativo e a API Responses da OpenAI. A chave fica exclusivamente no servidor.

## Requisitos
- Node.js 20.19+ (compatível também com a versão necessária pelo Vite 8).
- Uma chave de API da OpenAI com faturamento/créditos habilitados.

## Configuração
1. Na raiz do projeto, copie `.env.example` para `.env`.
2. Preencha `OPENAI_API_KEY` com sua chave.
3. Opcionalmente, altere `OPENAI_MODEL` ou `API_PORT`.

## Execução
Em um terminal, execute `npm run server`.
Em outro terminal, execute `npm run dev`.

A API disponibiliza:
- `GET /api/health`: verificação de disponibilidade.
- `POST /api/chat`: recebe `{ "message": "...", "history": [] }`.

O histórico aceita apenas mensagens `user` e `assistant`, limitado às dez últimas entradas. O servidor recupera registros do arquivo `src/dados/orgaos.js` antes de chamar a IA. Se a informação não estiver no cadastro, o assistente deve declarar essa limitação.

A configuração do proxy do Vite encaminha `/api` para a API local durante o desenvolvimento.
