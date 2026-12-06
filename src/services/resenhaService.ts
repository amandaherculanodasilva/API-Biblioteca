import { Resenha, IResenha } from "../models/Resenha";

export function recuperarTodos() {
  return Resenha.find();
}

export function cadastrar(dados: IResenha) {
  return Resenha.create(dados);
}

export function atualizarPorId(id: string, dados: IResenha) {
  return Resenha.findByIdAndUpdate(id, dados, { new: true, runValidators: true });
}

export function recuperarPorId(id: string) {
  return Resenha.findById(id);
}

export function removerPorId(id: string) {
  return Resenha.findByIdAndDelete(id);
}
