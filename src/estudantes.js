// src/estudantes.js
// Módulo central do projeto: CRUD, cálculos, relatórios e validações.
// Comentários estilo "recado meu" explicando cada parte pra eu entender depois.

// IMPORTS
const fs = require('fs');
const path = require('path');
const readline = require('readline-sync'); // importo apenas UMA vez, sempre no topo

// Caminhos para persistência
const DATA_DIR = path.join(__dirname, '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'estudantes.json');

// Array em memória (vai ser carregado com carregar())
let estudantes = [];

/*
  Função: carregar
  - Lê o arquivo JSON em data/estudantes.json se existir.
  - Se não existir, carrega o seed src/data.js e salva imediatamente para persistir.
  - (Recado: isso garante que o projeto inicia sempre com dados válidos.)
*/
function carregar() {
  if (fs.existsSync(DATA_FILE)) {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    estudantes = JSON.parse(raw);
  } else {
    estudantes = require(path.join(__dirname, 'data.js'));
    salvar();
  }
}

/*
  Função: salvar
  - Salva o array estudantes em data/estudantes.json
  - (Recado: sempre chamo salvar() após qualquer alteração que precise persistir)
*/
function salvar() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
  fs.writeFileSync(DATA_FILE, JSON.stringify(estudantes, null, 2), 'utf-8');
}

/*
  Validações simples:
  - nome: não pode ser vazio
  - idade: número inteiro > 0
  - nota: número entre 0 e 10
  (Recado: sempre valido entradas no momento de leitura/interação.)
*/
function validarNome(nome) {
  return typeof nome === 'string' && nome.trim().length > 0;
}

function validarIdade(idade) {
  return Number.isInteger(idade) && idade > 0;
}

function validarNota(nota) {
  return typeof nota === 'number' && !isNaN(nota) && nota >= 0 && nota <= 10;
}

/*
  Função: calcularMedia
  - Recebe um array de notas e retorna a média numérica (0 se vazio)
  - Usa reduce (requisito)
*/
function calcularMedia(notas) {
  if (!Array.isArray(notas) || notas.length === 0) return 0;
  const soma = notas.reduce((acc, n) => acc + n, 0);
  return soma / notas.length;
}

/*
  Função: mediaTurma
  - Calcula a média das médias de cada estudante (usar map + reduce)
  - Mesmo se algum estudante não tiver notas, a função lida com isso (média 0)
*/
function mediaTurma() {
  if (estudantes.length === 0) return 0;
  // uso map pra transformar em médias e reduce pra média geral
  const medias = estudantes.map(s => calcularMedia(Array.isArray(s.notas) ? s.notas : []));
  const soma = medias.reduce((acc, m) => acc + m, 0);
  return soma / medias.length;
}

/*
  Função: listarEstudantes
  - Mostra todos no console com média formatada
  - (Recado: essa é a listagem principal do menu)
*/
function listarEstudantes() {
  console.log("\n📋 Lista de estudantes:");
  if (estudantes.length === 0) {
    console.log("Nenhum estudante cadastrado.");
    return;
  }

  estudantes.forEach(est => {
    const media = calcularMedia(Array.isArray(est.notas) ? est.notas : []);
    console.log(`ID: ${est.id} | Nome: ${est.nome} | Idade: ${est.idade} | Email: ${est.email} | Média: ${media.toFixed(2)}`);
  });

  console.log(`\n📊 Média da turma: ${mediaTurma().toFixed(2)}`);
}

/*
  Função: buscarEstudantesPorNome
  - Busca parcial, case-insensitive (usa filter e toLowerCase)
  - Retorna array de estudantes encontrados
*/
function buscarEstudantesPorNome(termo) {
  if (!termo || termo.trim() === '') return [];
  const t = termo.toLowerCase();
  return estudantes.filter(s => s.nome && s.nome.toLowerCase().includes(t));
}

/*
  Função: buscarEstudantePorId
  - Usa find
*/
function buscarEstudantePorId(id) {
  return estudantes.find(s => s.id === id) || null;
}

/*
  Função: adicionarEstudante
  - Lê do terminal (readline-sync) e valida campos
  - Adiciona ao array e chama salvar()
  - (Recado: sempre valida nome/idade/notas)
*/
function adicionarEstudanteInterativo() {
  // leitura de dados com validação
  let nome = readline.question("Nome: ").trim();
  if (!validarNome(nome)) {
    console.log("Nome inválido. Não pode ser vazio.");
    return;
  }

  let idadeStr = readline.question("Idade: ");
  let idade = Number(idadeStr);
  if (!Number.isInteger(idade)) {
    console.log("Idade inválida. Digite um número inteiro.");
    return;
  }
  if (!validarIdade(idade)) {
    console.log("Idade deve ser um número inteiro positivo.");
    return;
  }

  let email = readline.question("Email: ").trim();

  // notas (opcional)
  let notas = [];
  let qtdNotasStr = readline.question("Quantas notas quer cadastrar (pressione Enter para 0)? ");
  let qtdNotas = qtdNotasStr === '' ? 0 : Number(qtdNotasStr);

  if (isNaN(qtdNotas) || qtdNotas < 0) {
    console.log("Quantidade de notas inválida.");
    return;
  }

  for (let i = 0; i < qtdNotas; i++) {
    let notaStr = readline.question(`Nota ${i + 1}: `);
    let nota = Number(notaStr);
    if (!validarNota(nota)) {
      console.log("Nota inválida. Deve ser número entre 0 e 10.");
      i--; // repete
    } else {
      notas.push(nota);
    }
  }

  const id = estudantes.length > 0 ? estudantes[estudantes.length - 1].id + 1 : 1;
  const media = notas.length > 0 ? calcularMedia(notas).toFixed(2) : "0.00";

  const novo = { id, nome, idade, email, notas, media };
  estudantes.push(novo);
  salvar();
  console.log("✅ Estudante criado:", novo);
}

/*
  Função: adicionarNotas
  - Adiciona/atualiza notas para um estudante existente (interativo)
  - Recalcula média e salva
*/
function adicionarNotasInterativo(id) {
  const estudante = buscarEstudantePorId(id);
  if (!estudante) {
    console.log("Estudante não encontrado.");
    return;
  }

  let qtdNotasStr = readline.question("Quantas notas deseja adicionar? ");
  let qtdNotas = Number(qtdNotasStr);
  if (isNaN(qtdNotas) || qtdNotas <= 0) {
    console.log("Quantidade inválida.");
    return;
  }

  // reset das notas (comportamento: substitui)
  estudante.notas = [];
  for (let i = 0; i < qtdNotas; i++) {
    let notaStr = readline.question(`Nota ${i + 1}: `);
    let nota = Number(notaStr);
    if (!validarNota(nota)) {
      console.log("Nota inválida. Deve ser entre 0 e 10.");
      i--;
    } else {
      estudante.notas.push(nota);
    }
  }

  estudante.media = calcularMedia(estudante.notas).toFixed(2);
  salvar();
  console.log(`✅ Notas atualizadas. Média de ${estudante.nome}: ${estudante.media}`);
}

/*
  Função: atualizarEstudante
  - Atualiza nome/idade/email (não toca nas notas, a menos que queira)
  - Usa findIndex e substituição (salva depois)
*/
function atualizarEstudante(id, novosDados) {
  const idx = estudantes.findIndex(s => s.id === id);
  if (idx === -1) return false;

  const atual = estudantes[idx];
  const atualizado = { ...atual, ...novosDados, id: atual.id };

  // Se vierem novas notas via novosDados, validamos e atualizamos média
  if (Array.isArray(novosDados.notas)) {
    // validar cada nota
    const notasValidas = novosDados.notas.every(n => validarNota(n));
    if (!notasValidas) {
      throw new Error("Notas inválidas ao atualizar.");
    }
    atualizado.media = calcularMedia(novosDados.notas).toFixed(2);
  }

  estudantes[idx] = atualizado;
  salvar();
  return true;
}

/*
  Função: removerEstudante
*/
function removerEstudante(id) {
  const idx = estudantes.findIndex(s => s.id === id);
  if (idx === -1) return null;
  const removido = estudantes.splice(idx, 1)[0];
  salvar();
  return removido;
}

/*
  Função: estudanteMaiorMedia
  - Identifica o estudante com maior média
  - Usa map + reduce (ou reduce direto)
*/
function estudanteMaiorMedia() {
  if (estudantes.length === 0) return null;
  // usamos reduce direto pra retornar o estudante com maior média
  return estudantes.reduce((melhor, atual) => {
    const mAtual = calcularMedia(Array.isArray(atual.notas) ? atual.notas : []);
    const mMelhor = calcularMedia(Array.isArray(melhor.notas) ? melhor.notas : []);
    return mAtual > mMelhor ? atual : melhor;
  }, estudantes[0]);
}

/*
  Função: listarPorSituacao
  - Gera três listas: aprovados (>=7), recuperacao (5.0-6.9), reprovados (<5)
  - Usa filter
*/
function listarPorSituacao() {
  // garantimos que usamos o cálculo dinâmico pra consistência
  const aprovados = estudantes.filter(s => calcularMedia(Array.isArray(s.notas) ? s.notas : []) >= 7.0);
  const recuperacao = estudantes.filter(s => {
    const m = calcularMedia(Array.isArray(s.notas) ? s.notas : []);
    return m >= 5.0 && m < 7.0;
  });
  const reprovados = estudantes.filter(s => calcularMedia(Array.isArray(s.notas) ? s.notas : []) < 5.0);

  return { aprovados, recuperacao, reprovados };
}

/*
  Exporto as funções que o index.js vai usar
*/
carregar(); // carrega dados ao importar

module.exports = {
  estudantes,
  listarEstudantes,
  buscarEstudantesPorNome,
  buscarEstudantePorId,
  adicionarEstudanteInterativo,
  adicionarNotasInterativo,
  atualizarEstudante,
  removerEstudante,
  calcularMedia,
  mediaTurma,
  estudanteMaiorMedia,
  listarPorSituacao
};