import dotenv from "dotenv";
import mongoose from "mongoose";
import { conectarBanco } from "./config/database";
import { cadastrar, recuperarTodos } from "./services/livroService";
import { livros } from "./dados/livros";
dotenv.config();
async function inserirLivros() {
    await conectarBanco();
    const existentes = await recuperarTodos();
    for (const livro of livros) {
        if (!existentes.find(item => item.titulo === livro.titulo)) {
            await cadastrar(livro);
        }
    }
    console.log("Livros iniciais inseridos.");
    await mongoose.disconnect();
}
inserirLivros();
