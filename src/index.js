// src/index.js
// Ponto de entrada do projeto e frontend (interface de login e chamada ao menu)

const readline = require('readline-sync');
const { menu } = require('./views/menu');

function iniciar() {
  console.log('\n--- Login do Sistema ---');
  let logado = false;
  let tentativas = 0;

  while (!logado && tentativas < 3) {
    const login = readline.question('Login: ');
    const senha = readline.question('Senha: ', { hideEchoBack: true });

    if (login === 'admin' && senha === 'admin') {
      logado = true;
      console.log('Login realizado com sucesso!');
      menu();
    } else {
      console.log('Login ou senha incorretos. Tente novamente.\n');
      tentativas++;
    }
  }

  if (!logado) {
    console.log('Acesso bloqueado. Número de tentativas excedido.');
  }
}

iniciar();