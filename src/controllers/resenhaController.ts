import { Request, Response } from "express";
import * as resenhaService from "../services/resenhaService";

export async function recuperarTodos(req: Request, res: Response) {
    try {
        const resenhas = await resenhaService.recuperarTodos();
        return res.status(200).json(resenhas);
    }
    catch (erro) {
        return res.status(500).json({ mensagem: "Erro ao recuperar resenhas." });
    }
}

export async function cadastrar(req: Request, res: Response) {
    try {
        if (!dadosValidos(req.body)) {
            return res.status(400).json({ mensagem: "Preencha livro e resenha." });
        }
        const resenha = await resenhaService.cadastrar(req.body);
        return res.status(201).json(resenha);
    }
    catch (erro) {
        return res.status(400).json({ mensagem: "Não foi possível publicar a resenha." });
    }
}

export async function atualizarPorId(req: Request, res: Response) {
    try {
        if (!dadosValidos(req.body))
            return res.status(400).json({ mensagem: "Dados inválidos." });
        const resenha = await resenhaService.atualizarPorId(String(req.params.id), req.body);
        if (!resenha)
            return res.status(404).json({ mensagem: "Resenha não encontrada" });
        const atualizado = await resenhaService.recuperarPorId(String(req.params.id));
        return res.status(200).json(atualizado);
    }
    catch (erro) {
        return res.status(400).json({ mensagem: "Não foi possível atualizar a resenha." });
    }
}
function dadosValidos(dados: any) {
    return dados && typeof dados.livro === "string" && dados.livro.trim() !== "" &&
        typeof dados.texto === "string" && dados.texto.trim() !== "" &&
        typeof dados.hashtag === "string" && dados.hashtag.trim() !== "" &&
        typeof dados.curtidas === "number" && dados.curtidas >= 0 && dados.curtidas % 1 === 0;
}

export async function recuperarPorId(req: Request, res: Response) {
    try {
        const resenha = await resenhaService.recuperarPorId(String(req.params.id));
        if (!resenha)
            return res.status(404).json({ mensagem: "Resenha não encontrada" });
        return res.status(200).json(resenha);
    }
    catch (erro) {
        return res.status(400).json({ mensagem: "ID inválido" });
    }
}

export async function removerPorId(req: Request, res: Response) {
    try {
        const resenha = await resenhaService.removerPorId(String(req.params.id));
        if (!resenha)
            return res.status(404).json({ mensagem: "Resenha não encontrada" });
        return res.status(204).send();
    }
    catch (erro) {
        return res.status(400).json({ mensagem: "Não foi possível excluir a resenha." });
    }
}
