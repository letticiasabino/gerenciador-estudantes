# Mini-projeto: Gerenciador de Estudantes (Node.js)

Projeto simples em **JavaScript (Node.js)** que implementa um gerenciador de estudantes pelo terminal.
Atende os requisitos: cadastro, listagem, busca parcial, cálculo de médias, relatórios (aprovados/recuperação/reprovados), validações, persistência em JSON e interface por menu.


## Requisitos técnicos cumpridos

JavaScript puro (Node.js)
Uso de arrays/objetos

Implementação de várias funções (calcularMedia, mediaTurma, adicionarEstudanteInterativo, adicionarNotasInterativo, listarPorSituacao, estudanteMaiorMedia, etc.)

Uso de métodos map, filter, find, reduce
Interface via terminal
Comentários explicativos


## Como rodar
1. Instale o Node.js (se ainda não tiver).
2. Abra o terminal na pasta do projeto.
3. Rode `npm install` para instalar dependências.
4. Rode `npm start` para iniciar o menu no terminal.


## Estrutura

mini-projeto-estudantes/ 
  ├─ data/            # arquivo onde os dados serão salvos automaticamente (estudantes.json) 
  ├─ src/ 
  │  
  ├─ data.js          # seed / dados de exemplo
  │  
  ├─ estudantes.js    # lógica e funções (CRUD, cálculos, relatórios) 
  │  
  └─ index.js         # menu e interação com o usuário
  ├─ package.json 
  └─ README.md


## Funcionalidades

- Cadastro de estudantes (nome, idade, email, notas)
- Listagem de estudantes com média calculada
- Busca parcial por nome (case-insensitive)
- Cálculo da média individual e média da turma
- Identificação do estudante com maior média

- Relatórios:

*Aprovados (média >= 7.0)
*Recuperação (5.0 <= média < 7.0)
*Reprovados (média < 5.0)

- Validações: nome não vazio, idade inteira positiva, notas entre 0 e 10
- Persistência simples em data/estudantes.json
