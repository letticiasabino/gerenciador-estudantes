// src/models/estudantesModel.js
// Modelo para gerenciar os dados dos estudantes e persistência

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'estudantes.json');

let estudantes = [];

function carregar() {
  if (fs.existsSync(DATA_FILE)) {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    estudantes = JSON.parse(raw);
  } else {
    estudantes = require(path.join(__dirname, '..', 'data.js'));
    salvar();
  }
}

function salvar() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
  fs.writeFileSync(DATA_FILE, JSON.stringify(estudantes, null, 2), 'utf-8');
}

function getTodos() {
  return estudantes;
}

function buscarPorId(id) {
  return estudantes.find(s => s.id === id) || null;
}

function buscarPorNome(termo) {
  if (!termo || termo.trim() === '') return [];
  const t = termo.toLowerCase();
  return estudantes.filter(s => s.nome && s.nome.toLowerCase().includes(t));
}

function adicionar(estudante) {
  estudantes.push(estudante);
  salvar();
}

function atualizar(id, novosDados) {
  const idx = estudantes.findIndex(s => s.id === id);
  if (idx === -1) return false;
  
  const atual = estudantes[idx];
  estudantes[idx] = { ...atual, ...novosDados, id: atual.id };
  salvar();
  return true;
}

function remover(id) {
  const idx = estudantes.findIndex(s => s.id === id);
  if (idx === -1) return null;
  const removido = estudantes.splice(idx, 1)[0];
  salvar();
  return removido;
}

function gerarId() {
  return estudantes.length > 0 ? estudantes[estudantes.length - 1].id + 1 : 1;
}

// Inicializa carregando os dados
carregar();

module.exports = {
  getTodos,
  buscarPorId,
  buscarPorNome,
  adicionar,
  atualizar,
  remover,
  gerarId,
  salvar // Exposto caso o controller precise forçar o save após editar um estudante obtido por referência
};
