# API Biblioteca — livros e resenhas

1. Abra a pasta no VS Code e crie o arquivo `.env` a partir de `.env.example`. Informe a URI do seu MongoDB Atlas. Não publique o `.env`.
2. Execute `npm install`.
3. Execute `npm start`.
4. Consulte `http://localhost:3000/livros` e `http://localhost:3000/resenhas`.

Se precisar cadastrar dados iniciais, mantenha a API local rodando e, em outro terminal, execute `npm run dados` ou `npm run resenhas`. Os scripts consultam a API e cadastram somente registros ausentes. Não execute se o banco já estiver preenchido.

GitHub: https://github.com/amandaherculanodasilva/API-Biblioteca

Render: https://api-biblioteca-u57c.onrender.com

Build: `npm install --include=dev`. Start: `npm start`. Preserve a variável `MONGODB_URI` no Render.

Rotas: GET /; GET, POST /livros; GET, PUT, DELETE /livros/:id; GET, POST /resenhas; GET, PUT, DELETE /resenhas/:id.
