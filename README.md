# Mini-projeto: Gerenciador de Estudantes (Node.js)

Bem-vindo ao **Gerenciador de Estudantes**, um projeto simples e didático desenvolvido em **JavaScript (Node.js)** para gerenciamento de estudantes via terminal. O objetivo é demonstrar conceitos fundamentais de programação, manipulação de arquivos, arrays, objetos e interação com o usuário, além de boas práticas de validação e persistência de dados.

---

## ✨ Funcionalidades

- **Cadastro de estudantes:** Adicione novos estudantes informando nome, idade, email e notas.
- **Listagem:** Visualize todos os estudantes cadastrados, com suas médias calculadas automaticamente.
- **Busca parcial por nome:** Encontre estudantes digitando parte do nome (busca case-insensitive).
- **Cálculo de médias:** Média individual de cada estudante e média geral da turma.
- **Atualização e remoção:** Atualize dados ou remova estudantes pelo ID.
- **Notas:** Adicione ou atualize notas de um estudante, com recálculo automático da média.
- **Relatórios:** Veja listas separadas de aprovados, em recuperação e reprovados, conforme a média.
- **Identificação do melhor estudante:** Descubra quem tem a maior média da turma.
- **Validações:** Nome não pode ser vazio, idade deve ser um número inteiro positivo, notas entre 0 e 10.
- **Persistência automática:** Todos os dados são salvos em `data/estudantes.json` para não perder informações ao fechar o programa.

---

## 🚀 Como rodar o projeto

1. **Pré-requisitos:**  
   - Tenha o [Node.js](https://nodejs.org/) instalado em sua máquina.

2. **Instale as dependências:**  
   No terminal, dentro da pasta do projeto, execute:
   ```sh
   npm install
   ```

3. **Inicie o programa:**  
   Para rodar o menu interativo:
   ```sh
   npm start
   ```
   Ou, se quiser rodar em modo de desenvolvimento (reinicia ao salvar arquivos):
   ```sh
   npm run dev
   ```

---

## 🗂️ Estrutura do Projeto

```
mini-projeto-estudantes/
├── data/
│   └── estudantes.json      # Arquivo onde os dados dos estudantes são salvos automaticamente
├── src/
│   ├── data.js              # Dados de exemplo (seed), usados apenas na primeira execução
│   ├── estudantes.js        # Lógica principal: CRUD, cálculos, relatórios, validações
│   └── index.js             # Menu e interação com o usuário via terminal
├── package.json             # Configurações do projeto e dependências
└── README.md                # Este arquivo de documentação
```

---

## 📖 Exemplos de Uso

### 1. Cadastro de Estudante

Ao escolher a opção de adicionar estudante, o sistema solicitará:
- Nome
- Idade
- Email
- Quantidade de notas (opcional)
- Notas (valores entre 0 e 10)

Exemplo:
```
Nome: Ana Souza
Idade: 21
Email: ana.souza@gmail.com
Quantas notas quer cadastrar (pressione Enter para 0)? 3
Nota 1: 8
Nota 2: 7
Nota 3: 9
✅ Estudante criado: { id: 1, nome: 'Ana Souza', idade: 21, email: 'ana.souza@gmail.com', notas: [8,7,9], media: '8.00' }
```

### 2. Listagem de Estudantes

Exibe todos os estudantes cadastrados, mostrando ID, nome, idade, email e média. Também mostra a média geral da turma.

### 3. Busca por Nome

Digite parte do nome para buscar estudantes. Exemplo:
```
Digite parte do nome: ana
Resultados:
ID: 1 | Nome: Ana Souza | Média: 8.00
```

### 4. Relatórios

Mostra três listas:
- **Aprovados:** média ≥ 7.0
- **Recuperação:** 5.0 ≤ média < 7.0
- **Reprovados:** média < 5.0

---

## 🛠️ Tecnologias e Conceitos Utilizados

- **Node.js**: Ambiente de execução JavaScript no servidor.
- **readline-sync**: Biblioteca para entrada de dados via terminal.
- **Manipulação de arquivos**: Leitura e escrita de arquivos JSON para persistência dos dados.
- **Arrays e Objetos**: Estruturas principais para armazenar e manipular estudantes.
- **Funções de array**: Uso intensivo de `map`, `filter`, `find`, `reduce`.
- **Validações**: Garantia de dados consistentes e seguros.
- **Modularização**: Separação clara entre lógica de negócio e interface.

---

## 📋 Requisitos Técnicos Atendidos

- JavaScript puro (Node.js)
- Uso de arrays/objetos
- Implementação de funções como `calcularMedia`, `mediaTurma`, `adicionarEstudanteInterativo`, `adicionarNotasInterativo`, `listarPorSituacao`, `estudanteMaiorMedia`, entre outras
- Uso de métodos `map`, `filter`, `find`, `reduce`
- Interface via terminal
- Comentários explicativos no código

---

## 💡 Observações

- O arquivo `data/estudantes.json` é criado e atualizado automaticamente. Não edite manualmente para evitar inconsistências.
- O projeto é totalmente interativo pelo terminal, não possui interface gráfica.
- O seed inicial (`src/data.js`) só é usado se não existir o arquivo de dados.

---

## 👩‍💻 Autora

Desenvolvido por Lettícia Sabino.

---

Sinta-se à vontade para contribuir, sugerir melhorias ou relatar problemas!