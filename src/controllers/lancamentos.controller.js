import {
  obterLancamentos,
  obterLancamentoPorId,
  cadastrarLancamento,
  filtrarLancamentos,
  obterTotalLancamentos,
} from "../services/lancamentos.services.js";

// READ
export async function listar(req, res) {
  const resultado = await filtrarLancamentos(req.query);

  if (resultado.erro) {
    return res.status(400).json({
      mensagem: resultado.erro,
    });
  }

  const lancamentosFiltrados = await resultado.resultado;

  lancamentosFiltrados.sort((a, b) => new Date(b.data) - new Date(a.data));

  res.json(lancamentosFiltrados);
}

export async function buscarPorId(req, res) {
  const id = Number(req.params.id);

  const lancamento = await obterLancamentoPorId(id);

  if (!lancamento) {
    return res.status(404).json({
      mensagem: "Lançamento não encontrado",
    });
  }

  res.json(lancamento);
}

// CREATE
export async function criar(req, res) {
  const { tipo, descricao, valor, categoria, data, idConta } = req.body;

  const resultado = await cadastrarLancamento(
    tipo,
    descricao,
    valor,
    categoria,
    data,
    idConta,
  );

  if (resultado.naoEncontrado) {
    return res.status(404).json("Conta não encontrada");
  }

  if (resultado.erro) {
    return res.status(400).json(resultado.erro);
  }

  res.status(201).json({
    mensagem: "Lançamento cadastrado com sucesso",
    lancamento: resultado.lancamento,
    novoSaldo: resultado.novoSaldo,
  });
}

// RESUMO / TOTAL
export async function total(req, res) {
  const resultado = await obterTotalLancamentos(req.query);

  if (resultado.erro) {
    return res.status(400).json({
      mensagem: resultado.erro,
    });
  }

  res.json(resultado);
}
