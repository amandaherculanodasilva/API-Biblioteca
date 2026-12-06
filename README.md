# API Biblioteca — livros e resenhas
1. Abra esta pasta no VS Code. Copie o .env original por cima do .env vazio deste ZIP (mesma URI e banco). Não publique o .env.
2. npm install
3. npm start
4. Abra http://localhost:3000/livros e http://localhost:3000/resenhas. Ambos devem retornar arrays JSON.
5. Se livros retornar [] e você confirmou que está no banco correto, use npm run dados somente se quiser inserir os livros iniciais ausentes. Não é necessário em um banco já preenchido.
Render existente: https://api-biblioteca-u57c.onrender.com — publique na mesma pasta Git original, preservando .git e .env. Build: npm install --include=dev; Start: npm start. Preserve MONGODB_URI no Render.
Rotas livros: GET /livros, GET /livros/:id, POST /livros, PUT /livros/:id, DELETE /livros/:id. Resenhas: GET /resenhas, GET /resenhas/:id, POST /resenhas, PUT /resenhas/:id, DELETE /resenhas/:id.
