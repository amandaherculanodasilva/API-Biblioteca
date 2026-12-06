import { Schema, model } from "mongoose";

export interface ILivro {
    titulo: string;
    autor: string;
    imagem: string;
    descricao: string;
    paginas: number;
    avaliacao: number;
    categoria: string;
    status: string;
}
const livroSchema = new Schema<ILivro>({
    titulo: String,
    autor: String,
    imagem: String,
    descricao: String,
    paginas: Number,
    avaliacao: Number,
    categoria: String,
    status: String
});

export const Livro = model<ILivro>("Livro", livroSchema);
