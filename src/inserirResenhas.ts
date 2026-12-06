import dotenv from "dotenv";
import { IResenha } from "./models/Resenha";

dotenv.config();
const URL = `http://localhost:${process.env.PORT || 3000}/resenhas`;

async function inserirResenhas() {
    const exemplos = [
        {
            livro: "Dom Casmurro",
            texto: "Uma leitura que faz pensar sobre memória e confiança.",
            hashtag: "#LiteraturaBrasileira",
            curtidas: 3
        },
        {
            livro: "O Pequeno Príncipe",
            texto: "Uma história simples, bonita e cheia de significado.",
            hashtag: "#Leitura",
            curtidas: 5
        }
    ];
    try {
        const resposta = await fetch(URL);
        if (!resposta.ok) {
            console.log("Não foi possível consultar os registros.");
            return;
        }
        const existentes: IResenha[] = await resposta.json();
        exemplos.map(async (resenha) => {
            if (!existentes.find((item) => item.livro === resenha.livro && item.texto === resenha.texto)) {
                try {
                    const resultado = await fetch(URL, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(resenha)
                    });
                    if (resultado.ok) {
                        console.log("Resenha cadastrado(a).");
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

inserirResenhas();
