import dotenv from "dotenv";
import { ILivro } from "./models/Livro";
import { livros } from "./dados/livros";

dotenv.config();
const URL = `http://localhost:${process.env.PORT || 3000}/livros`;

async function inserirLivros() {
    try {
        const resposta = await fetch(URL);
        if (!resposta.ok) {
            console.log("Não foi possível consultar os registros.");
            return;
        }
        const existentes: ILivro[] = await resposta.json();
        livros.map(async (livro) => {
            if (!existentes.find((item) => item.titulo === livro.titulo)) {
                try {
                    const resultado = await fetch(URL, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(livro)
                    });
                    if (resultado.ok) {
                        console.log("Livro cadastrado(a).");
                    }
                    else {
                        console.log("Não foi possível cadastrar o registro.");
                    }
                }
                catch (erro) {
                    console.log("Erro ao cadastrar:", erro);
                }
            }
        });
    }
    catch (erro) {
        console.log("Inicie a API local antes de inserir os dados.", erro);
    }
}

inserirLivros();
