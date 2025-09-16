// src/index.js
// Menu principal do projeto (interface via terminal).
// Coloquei comentários como "recado meu" para lembrar o que cada opção faz.

// import
const readline = require('readline-sync'); // importo só aqui no index também, mas atenção: é outro arquivo, não duplicamos dentro do mesmo arquivo
const estCtrl = require('./estudantes');

// Função para exibir menus e tratar opções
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
        estCtrl.listarEstudantes();
        break;

      case 2:
        {
          const termo = readline.question('Digite parte do nome: ');
          const encontrados = estCtrl.buscarEstudantesPorNome(termo);
          if (encontrados.length === 0) {
            console.log('Nenhum estudante encontrado.');
          } else {
            console.log('Resultados:');
            encontrados.forEach(e => {
              const media = estCtrl.calcularMedia(e.notas);
              console.log(`ID: ${e.id} | Nome: ${e.nome} | Média: ${media.toFixed(2)}`);
            });
          }
        }
        break;

      case 3:
        estCtrl.adicionarEstudanteInterativo();
        break;

      case 4:
        {
          const id = Number(readline.question('ID do estudante para atualizar: '));
          const est = estCtrl.buscarEstudantePorId(id);
          if (!est) {
            console.log('Estudante não encontrado.');
            break;
          }
          // Pergunto novos dados (pode pressionar Enter para manter)
          const novoNome = readline.question(`Novo nome (${est.nome}): `) || est.nome;
          const novaIdadeStr = readline.question(`Nova idade (${est.idade}): `) || String(est.idade);
          const novaIdade = Number(novaIdadeStr);
          const novoEmail = readline.question(`Novo email (${est.email}): `) || est.email;

          try {
            const sucesso = estCtrl.atualizarEstudante(id, {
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
          const removido = estCtrl.removerEstudante(idR);
          if (removido) console.log(`Estudante ${removido.nome} removido.`);
          else console.log('Estudante não encontrado.');
        }
        break;

      case 6:
        {
          const idN = Number(readline.question('ID do estudante para adicionar notas: '));
          estCtrl.adicionarNotasInterativo(idN);
        }
        break;

      case 7:
        {
          const { aprovados, recuperacao, reprovados } = estCtrl.listarPorSituacao();
          console.log('\n✅ Aprovados:');
          if (aprovados.length === 0) console.log('Nenhum');
          else aprovados.forEach(a => console.log(`${a.id} - ${a.nome} | Média: ${estCtrl.calcularMedia(a.notas).toFixed(2)}`));

          console.log('\n🔁 Recuperação:');
          if (recuperacao.length === 0) console.log('Nenhum');
          else recuperacao.forEach(r => console.log(`${r.id} - ${r.nome} | Média: ${estCtrl.calcularMedia(r.notas).toFixed(2)}`));

          console.log('\n❌ Reprovados:');
          if (reprovados.length === 0) console.log('Nenhum');
          else reprovados.forEach(rp => console.log(`${rp.id} - ${rp.nome} | Média: ${estCtrl.calcularMedia(rp.notas).toFixed(2)}`));
        }
        break;

      case 8:
        {
          const melhor = estCtrl.estudanteMaiorMedia();
          if (!melhor) console.log('Nenhum estudante cadastrado.');
          else console.log(`Melhor aluno: ${melhor.nome} | Média: ${estCtrl.calcularMedia(melhor.notas).toFixed(2)}`);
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

// Inicia o menu
menu();