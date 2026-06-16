# Gerenciador de Estudantes (Node.js Híbrido)

Bem-vindo ao **Gerenciador de Estudantes**, um projeto didático e completo desenvolvido em **JavaScript (Node.js)**. Recentemente, ele evoluiu de um simples aplicativo de terminal (CLI) para uma **aplicação híbrida**, ganhando uma **API REST com Express**, uma **Interface Web (SPA)** completa e **Dashboards interativos**.

O projeto demonstra arquitetura MVC, consumo de APIs no Frontend, persistência de dados local (JSON), e criação de interfaces modernas com HTML, CSS e Chart.js.

---

## ✨ Funcionalidades

- **Híbrido (Terminal e Web):** Gerencie alunos pelo prompt de comando interativo clássico ou pela nova interface Web (navegador).
- **Dashboard e Gráficos:** Visualização interativa da demografia da escola (Pizza, Rosca e Barras) usando **Chart.js**.
- **Login e Autenticação:** A interface web está protegida por um painel de login seguro.
- **Cadastro de estudantes:** Adicione novos estudantes via formulários modais (Web) ou linha de comando (CLI).
- **Relatórios:** Identifique a média geral da turma e veja listas separadas de aprovados, em recuperação e reprovados.
- **Validações e Persistência Automática:** Todos os dados são consolidados, validados e salvos no arquivo `data/estudantes.json`.

---

## 🚀 Como rodar o projeto

1. **Instale as dependências:**  
   No terminal, dentro da pasta do projeto, execute:
   ```sh
   npm install
   ```

2. **Para iniciar a Interface Visual (Recomendado):**  
   ```sh
   npm run web
   ```
   Abra seu navegador em: **http://localhost:3333**
   - **Login:** `admin`
   - **Senha:** `admin`

3. **Para iniciar o Terminal (Modo Clássico):**  
   ```sh
   npm start
   ```

---

## 🗂️ Estrutura do Projeto (MVC)

O código foi refatorado utilizando os princípios do padrão arquitetural **MVC** (Model-View-Controller) e SPA (Single Page Application):

```
mini-projeto-estudantes/
├── data/
│   └── estudantes.json            # Banco de dados local automatizado
├── public/
│   ├── index.html                 # Interface Web Principal (Views e Dashboards)
│   ├── script.js                  # Lógica do Frontend e integração com API
│   └── style.css                  # Estilos modernos, Dark Mode e Glassmorphism
├── src/
│   ├── controllers/
│   │   └── estudantesController.js # Lógica de negócio e rotas internas (Controller)
│   ├── models/
│   │   └── estudantesModel.js      # Persistência e manipulação do JSON (Model)
│   ├── utils/
│   │   └── validators.js           # Funções auxiliares de validação
│   ├── views/
│   │   └── menu.js                 # Lógica do painel interativo de Terminal (View)
│   ├── data.js                     # Seed de dados iniciais
│   ├── index.js                    # Ponto de entrada do CLI (Terminal)
│   └── server.js                   # Ponto de entrada da API Web (Express)
├── package.json                    # Dependências e Scripts
└── README.md                       # Documentação
```

---

## 🛠️ Tecnologias Utilizadas

- **Node.js**: Ambiente de execução backend.
- **Express & CORS**: Criação da API REST e middlewares.
- **HTML, CSS, JavaScript (Vanilla)**: Construção da Interface Web Single Page Application (SPA).
- **Chart.js**: Renderização de Dashboards analíticos no navegador.
- **readline-sync**: Input de comandos interativos no terminal clássico.
- **Arquitetura MVC**: Separação clara de responsabilidades.

---

## 💡 Observações e Segurança

- A porta da API foi configurada para `3333` visando evitar o clássico conflito de porta ocupada (EADDRINUSE) com frameworks populares (como React/Next na porta 3000).
- O arquivo `data/estudantes.json` é gerenciado automaticamente pela aplicação. Você pode interagir por ambas as plataformas (Web e Terminal) simultaneamente, pois o model gerencia a persistência centralizada.

---

## 👩‍💻 Autora

Desenvolvido por Lettícia Sabino.