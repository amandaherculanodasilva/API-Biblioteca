# API Biblioteca

Node.js, TypeScript, Express e MongoDB.

1. `npm install`
2. `cp .env.example .env`
3. Preencha MONGODB_URI no .env com a conexão do seu MongoDB Atlas.
4. `npm run dados` (uma vez, para cadastrar os 11 livros originais).
5. `npm start`

GET http://localhost:3000/livros lista os livros. GET /livros/:id consulta; POST /livros cadastra; PUT /livros/:id atualiza; DELETE /livros/:id exclui. GET /livros?categoria=Romance filtra. Use o _id retornado pelo MongoDB. POST e PUT recebem JSON com titulo, autor, descricao, categoria, paginas, avaliacao, status e imagem. Exemplo completo em livros.json.

Para publicar no Render: envie o código ao GitHub, crie um Web Service, configure Build Command `npm install --include=dev`, Start Command `npm start` e MONGODB_URI nas variáveis de ambiente. Não publique o .env. Depois substitua a URL no mobile pela URL real do serviço seguida de /livros.

As três capas locais são identificadas pelo nome do arquivo; o mobile mantém os arquivos originais. O middleware de cabeçalhos CORS permite o Expo Web acessar a API.
