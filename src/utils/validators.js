// src/utils/validators.js
// Funções utilitárias para validação de dados

function validarNome(nome) {
  return typeof nome === 'string' && nome.trim().length > 0;
}

function validarIdade(idade) {
  return Number.isInteger(idade) && idade > 0;
}

function validarNota(nota) {
  return typeof nota === 'number' && !isNaN(nota) && nota >= 0 && nota <= 10;
}

module.exports = {
  validarNome,
  validarIdade,
  validarNota
};
