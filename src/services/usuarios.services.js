import {
  listarUsuarios,
  buscarUsuarioPorId,
  criarUsuario,
  atualizarUsuario,
  deletarUsuario,
} from "../models/usuarios.models.js";

// READ
export async function obterUsuarios() {
  return listarUsuarios();
}

export async function obterUsuarioPorId(id) {
  return buscarUsuarioPorId(id);
}

// CREATE
export async function cadastrarUsuario(nome, email) {
  if (
    !nome ||
    typeof nome !== "string" ||
    !nome.trim() ||
    !email ||
    typeof email !== "string" ||
    !email.trim()
  ) {
    return {
      erro: 'Os campos "nome" e "email" são obrigatórios',
    };
  }

  const usuarios = await listarUsuarios();
  const emailExiste = usuarios.find(
    (usuario) =>
      usuario.email.toLocaleLowerCase() === email.trim().toLocaleLowerCase(),
  );

  if (emailExiste) {
    return {
      erro: "Esse email já está cadastrado",
    };
  }

  const novoUsuario = await criarUsuario({ nome: nome.trim(), email: email.trim() });

  return { usuario: novoUsuario };
}

// UPDATE
export async function editarUsuario(id, nome, email) {
  const usuario = await buscarUsuarioPorId(id);

  if (!usuario) {
    return { naoEncontrado: true };
  }

  if (
    typeof nome !== "string" ||
    !nome.trim() ||
    typeof email !== "string" ||
    !email.trim()
  ) {
    return {
      erro: 'Os campos "nome" e "email" são obrigatórios',
    };
  }

  const usuarios = await listarUsuarios();
  const emailExiste = usuarios.find(
    (u) =>
      u.email.toLowerCase() === email.trim().toLowerCase() &&
      u._id.toString() !== id,
  );

  if (emailExiste) {
    return {
      erro: "Este email já está cadastrado por outro usuário",
    };
  }

  const usuarioAtualizado = await atualizarUsuario(id, {
    nome: nome.trim(),
    email: email.trim(),
  });

  return { usuario: usuarioAtualizado };
}

// DELETE
export async function removerUsuario(id) {
  return deletarUsuario(id);
}
