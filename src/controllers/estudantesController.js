// src/controllers/estudantesController.js
// Controlador com regras de negócio e orquestração

const model = require('../models/estudantesModel');
const { validarNota } = require('../utils/validators');

function calcularMedia(notas) {
  if (!Array.isArray(notas) || notas.length === 0) return 0;
  const soma = notas.reduce((acc, n) => acc + n, 0);
  return soma / notas.length;
}

function mediaTurma() {
  const estudantes = model.getTodos();
  if (estudantes.length === 0) return 0;
  const medias = estudantes.map(s => calcularMedia(Array.isArray(s.notas) ? s.notas : []));
  const soma = medias.reduce((acc, m) => acc + m, 0);
  return soma / medias.length;
}

function listarEstudantes() {
  return model.getTodos().map(est => ({
    ...est,
    media: calcularMedia(Array.isArray(est.notas) ? est.notas : [])
  }));
}

function buscarEstudantesPorNome(termo) {
  return model.buscarPorNome(termo);
}

function buscarEstudantePorId(id) {
  return model.buscarPorId(id);
}

function adicionarEstudante(nome, idade, email, notas) {
  const id = model.gerarId();
  const media = notas.length > 0 ? calcularMedia(notas).toFixed(2) : "0.00";
  const novo = { id, nome, idade, email, notas, media };
  model.adicionar(novo);
  return novo;
}

function atualizarEstudante(id, novosDados) {
  if (Array.isArray(novosDados.notas)) {
    const notasValidas = novosDados.notas.every(n => validarNota(n));
    if (!notasValidas) {
      throw new Error("Notas inválidas ao atualizar.");
    }
    novosDados.media = calcularMedia(novosDados.notas).toFixed(2);
  }
  return model.atualizar(id, novosDados);
}

function removerEstudante(id) {
  return model.remover(id);
}

function estudanteMaiorMedia() {
  const estudantes = model.getTodos();
  if (estudantes.length === 0) return null;
  return estudantes.reduce((melhor, atual) => {
    const mAtual = calcularMedia(Array.isArray(atual.notas) ? atual.notas : []);
    const mMelhor = calcularMedia(Array.isArray(melhor.notas) ? melhor.notas : []);
    return mAtual > mMelhor ? atual : melhor;
  }, estudantes[0]);
}

function listarPorSituacao() {
  const estudantes = model.getTodos();
  const aprovados = estudantes.filter(s => calcularMedia(Array.isArray(s.notas) ? s.notas : []) >= 7.0);
  const recuperacao = estudantes.filter(s => {
    const m = calcularMedia(Array.isArray(s.notas) ? s.notas : []);
    return m >= 5.0 && m < 7.0;
  });
  const reprovados = estudantes.filter(s => calcularMedia(Array.isArray(s.notas) ? s.notas : []) < 5.0);

  return { aprovados, recuperacao, reprovados };
}

module.exports = {
  calcularMedia,
  mediaTurma,
  listarEstudantes,
  buscarEstudantesPorNome,
  buscarEstudantePorId,
  adicionarEstudante,
  atualizarEstudante,
  removerEstudante,
  estudanteMaiorMedia,
  listarPorSituacao
};
