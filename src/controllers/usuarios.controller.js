import {
  obterUsuarios,
  obterUsuarioPorId,
  cadastrarUsuario,
  editarUsuario,
  removerUsuario,
} from "../services/usuarios.services.js";

// READ
export async function listar(req, res) {
  const usuarios = await obterUsuarios();

  res.json(usuarios);
}

export async function buscarPorId(req, res) {
  const id = req.params.id;

  const usuario = await obterUsuarioPorId(id);

  if (!usuario) {
    return res.status(404).json({
      mensagem: "Usuário não encontrado",
    });
  }

  res.json(usuario);
}

// CREATE
export async function criar(req, res) {
  const { nome, email } = req.body;

  const resultado = await cadastrarUsuario(nome, email);

  if (resultado.erro) {
    return res.status(400).json({
      mensagem: resultado.erro,
    });
  }

  res.status(201).json(resultado.usuario);
}

// UPDATE
export async function atualizar(req, res) {
  const id = req.params.id;
  const { nome, email } = req.body;

  const resultado = await editarUsuario(id, nome, email);

  if (resultado.naoEncontrado) {
    return res.status(404).json({
      mensagem: "Usuário não encontrado",
    });
  }

  if (resultado.erro) {
    return res.status(400).json({
      mensagem: resultado.erro,
    });
  }

  res.json(resultado.usuario);
}

// DELETE
export async function excluir(req, res) {
  const id = req.params.id;

  const removido = await removerUsuario(id);

  if (!removido) {
    return res.status(404).json({
      mensagem: "Usuário não encontrado",
    });
  }

  res.status(204).json({
    mensagem: "Usuário deletado",
  });
}
