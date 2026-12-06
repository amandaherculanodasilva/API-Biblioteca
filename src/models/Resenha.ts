import { Schema, model } from "mongoose";

export interface IResenha {
    livro: string;
    texto: string;
    hashtag: string;
    curtidas: number;
}
const resenhaSchema = new Schema<IResenha>({
    livro: String,
    texto: String,
    hashtag: String,
    curtidas: Number
});

export const Resenha = model<IResenha>("Resenha", resenhaSchema);
