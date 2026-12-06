import { Request, Response } from "express";
import * as livroService from "../services/livroService";

export async function recuperarTodos(req: Request, res: Response) {
    try {
        const categoria = req.query.categoria;
        const livros = await livroService.recuperarTodos(categoria ? String(categoria) : undefined);
        return res.status(200).json(livros);
    }
    catch (erro) {
        return res.status(500).json({ mensagem: "Erro ao recuperar livros." });
    }
}

export async function recuperarPorId(req: Request, res: Response) {
    try {
        const livro = await livroService.recuperarPorId(String(req.params.id));
        if (!livro) {
            return res.status(404).json({ mensagem: "Livro não encontrado" });
        }
        return res.status(200).json(livro);
    }
    catch (erro) {
        return res.status(404).json({ mensagem: "Livro não encontrado" });
    }
}

export async function cadastrar(req: Request, res: Response) {
    try {
        const livro = await livroService.cadastrar(req.body);
        return res.status(201).json(livro);
    }
    catch (erro) {
        return res.status(400).json({ mensagem: "Não foi possível cadastrar o livro." });
    }
}

export async function removerPorId(req: Request, res: Response) {
    try {
        const livro = await livroService.removerPorId(String(req.params.id));
        if (!livro) {
            return res.status(404).json({ mensagem: "Livro não encontrado" });
        }
        return res.status(204).send();
    }
    catch (erro) {
        return res.status(404).json({ mensagem: "Livro não encontrado" });
    }
}

export async function atualizarPorId(req: Request, res: Response) {
    try {
        const id = String(req.params.id);
        const livro = await livroService.atualizarPorId(id, req.body);
        if (!livro) {
            return res.status(404).json({ mensagem: "Livro não encontrado" });
        }
        const atualizado = await livroService.recuperarPorId(String(req.params.id));
        return res.status(200).json(atualizado);
    }
    catch (erro) {
        return res.status(400).json({ mensagem: "Não foi possível atualizar o livro." });
    }
}
