// src/views/menu.js
// Visualização e interface com o usuário

const readline = require('readline-sync');
const controller = require('../controllers/estudantesController');
const { validarNome, validarIdade, validarNota } = require('../utils/validators');

function adicionarEstudanteInterativo() {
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
      i--;
    } else {
      notas.push(nota);
    }
  }

  const novo = controller.adicionarEstudante(nome, idade, email, notas);
  console.log("✅ Estudante criado:", novo);
}

function adicionarNotasInterativo(id) {
  const estudante = controller.buscarEstudantePorId(id);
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

  let notas = [];
  for (let i = 0; i < qtdNotas; i++) {
    let notaStr = readline.question(`Nota ${i + 1}: `);
    let nota = Number(notaStr);
    if (!validarNota(nota)) {
      console.log("Nota inválida. Deve ser entre 0 e 10.");
      i--;
    } else {
      notas.push(nota);
    }
  }

  controller.atualizarEstudante(id, { notas });
  const atualizado = controller.buscarEstudantePorId(id);
  console.log(`✅ Notas atualizadas. Média de ${atualizado.nome}: ${atualizado.media}`);
}

function listarEstudantesView() {
  console.log("\n📋 Lista de estudantes:");
  const estudantes = controller.listarEstudantes();
  if (estudantes.length === 0) {
    console.log("Nenhum estudante cadastrado.");
    return;
  }

  estudantes.forEach(est => {
    // Usamos Number(est.media) para evitar erro caso seja string
    const mediaFormatada = typeof est.media === 'number' ? est.media.toFixed(2) : Number(est.media).toFixed(2);
    console.log(`ID: ${est.id} | Nome: ${est.nome} | Idade: ${est.idade} | Email: ${est.email} | Média: ${mediaFormatada}`);
  });

  console.log(`\n📊 Média da turma: ${controller.mediaTurma().toFixed(2)}`);
}

function menu() {
  let opcao = -1;

  while (opcao !== 0) {
    console.log('\n=== Gerenciador de Estudantes ===');
    console.log('1 - Listar estudantes');
    console.log('2 - Buscar por nome (parcial)');
    console.log('3 - Adicionar estudante');
    console.log('4 - Atualizar estudante');
    console.log('5 - Remover estudante');
    console.log('6 - Adicionar notas e calcular média');
    console.log('7 - Relatórios (aprovados/recuperação/reprovados)');
    console.log('8 - Mostrar estudante com maior média');
    console.log('0 - Sair');

    opcao = Number(readline.question('Escolha uma opção: '));

    switch (opcao) {
      case 1:
        listarEstudantesView();
        break;

      case 2:
        {
          const termo = readline.question('Digite parte do nome: ');
          const encontrados = controller.buscarEstudantesPorNome(termo);
          if (encontrados.length === 0) {
            console.log('Nenhum estudante encontrado.');
          } else {
            console.log('Resultados:');
            encontrados.forEach(e => {
              const media = controller.calcularMedia(e.notas);
              console.log(`ID: ${e.id} | Nome: ${e.nome} | Média: ${media.toFixed(2)}`);
            });
          }
        }
        break;

      case 3:
        adicionarEstudanteInterativo();
        break;

      case 4:
        {
          const id = Number(readline.question('ID do estudante para atualizar: '));
          const est = controller.buscarEstudantePorId(id);
          if (!est) {
            console.log('Estudante não encontrado.');
            break;
          }
          const novoNome = readline.question(`Novo nome (${est.nome}): `) || est.nome;
          const novaIdadeStr = readline.question(`Nova idade (${est.idade}): `) || String(est.idade);
          const novaIdade = Number(novaIdadeStr);
          const novoEmail = readline.question(`Novo email (${est.email}): `) || est.email;

          try {
            const sucesso = controller.atualizarEstudante(id, {
              nome: novoNome,
              idade: novaIdade,
              email: novoEmail
            });
            if (sucesso) console.log('Estudante atualizado com sucesso!');
            else console.log('Falha ao atualizar.');
          } catch (err) {
            console.log('Erro ao atualizar:', err.message);
          }
        }
        break;

      case 5:
        {
          const idR = Number(readline.question('ID do estudante para remover: '));
          const removido = controller.removerEstudante(idR);
          if (removido) console.log(`Estudante ${removido.nome} removido.`);
          else console.log('Estudante não encontrado.');
        }
        break;

      case 6:
        {
          const idN = Number(readline.question('ID do estudante para adicionar notas: '));
          adicionarNotasInterativo(idN);
        }
        break;

      case 7:
        {
          const { aprovados, recuperacao, reprovados } = controller.listarPorSituacao();
          console.log('\n✅ Aprovados:');
          if (aprovados.length === 0) console.log('Nenhum');
          else aprovados.forEach(a => console.log(`${a.id} - ${a.nome} | Média: ${controller.calcularMedia(a.notas).toFixed(2)}`));

          console.log('\n🔁 Recuperação:');
          if (recuperacao.length === 0) console.log('Nenhum');
          else recuperacao.forEach(r => console.log(`${r.id} - ${r.nome} | Média: ${controller.calcularMedia(r.notas).toFixed(2)}`));

          console.log('\n❌ Reprovados:');
          if (reprovados.length === 0) console.log('Nenhum');
          else reprovados.forEach(rp => console.log(`${rp.id} - ${rp.nome} | Média: ${controller.calcularMedia(rp.notas).toFixed(2)}`));
        }
        break;

      case 8:
        {
          const melhor = controller.estudanteMaiorMedia();
          if (!melhor) console.log('Nenhum estudante cadastrado.');
          else console.log(`Melhor aluno: ${melhor.nome} | Média: ${controller.calcularMedia(melhor.notas).toFixed(2)}`);
        }
        break;

      case 0:
        console.log('Tchau! 👋');
        break;

      default:
        console.log('Opção inválida.');
    }
  }
}

module.exports = {
  menu
};
