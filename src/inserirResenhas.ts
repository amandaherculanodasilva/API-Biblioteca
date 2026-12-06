import "dotenv/config";
import mongoose from "mongoose";
import { conectarBanco } from "./config/database";
import { cadastrar, recuperarTodos } from "./services/resenhaService";
async function inserirResenhas() {
    await conectarBanco();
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
    const existentes = await recuperarTodos();
    for (const exemplo of exemplos) {
        if (!existentes.find(item => item.livro === exemplo.livro && item.texto === exemplo.texto)) {
            await cadastrar(exemplo);
        }
    }
    console.log("Resenhas iniciais conferidas.");
    await mongoose.disconnect();
}
inserirResenhas();
