// src/server.js
// Servidor Express para fornecer a API e os arquivos estáticos da Interface Web

const express = require('express');
const path = require('path');
const cors = require('cors');

const controller = require('./controllers/estudantesController');

const app = express();

// Middlewares globais
app.use(cors());
app.use(express.json());

// Servir a pasta "public" onde ficará nossa interface visual (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, '..', 'public')));

// ========================
// Rotas da API REST
// ========================

// 1. Endpoint de Login
app.post('/api/login', (req, res) => {
  const { login, senha } = req.body;
  // Login fixo conforme especificação
  if (login === 'admin' && senha === 'admin') {
    res.json({ success: true, token: 'fake-jwt-token' });
  } else {
    res.status(401).json({ success: false, message: 'Credenciais inválidas' });
  }
});

// Middleware simples para proteger rotas da API 
// (Na vida real usaria JWT. Aqui apenas verificamos se há um header Authorization)
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (authHeader === 'Bearer fake-jwt-token') {
    next();
  } else {
    res.status(403).json({ error: 'Acesso negado. Faça login.' });
  }
}

// 2. Listar todos os estudantes
app.get('/api/estudantes', authMiddleware, (req, res) => {
  const estudantes = controller.listarEstudantes();
  res.json(estudantes);
});

// 3. Adicionar novo estudante
app.post('/api/estudantes', authMiddleware, (req, res) => {
  const { nome, idade, email, notas } = req.body;
  try {
    const novo = controller.adicionarEstudante(nome, Number(idade), email, notas || []);
    res.status(201).json(novo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 4. Buscar estudante por ID
app.get('/api/estudantes/:id', authMiddleware, (req, res) => {
  const id = Number(req.params.id);
  const est = controller.buscarEstudantePorId(id);
  if (est) {
    const media = controller.calcularMedia(est.notas || []);
    res.json({ ...est, media });
  } else {
    res.status(404).json({ error: 'Estudante não encontrado' });
  }
});

// 5. Atualizar estudante
app.put('/api/estudantes/:id', authMiddleware, (req, res) => {
  const id = Number(req.params.id);
  const novosDados = req.body;
  // Convertendo notas caso tenham sido enviadas como string (o input html às vezes envia string)
  if (novosDados.notas && Array.isArray(novosDados.notas)) {
      novosDados.notas = novosDados.notas.map(n => Number(n));
  }
  
  if (novosDados.idade !== undefined) novosDados.idade = Number(novosDados.idade);

  try {
    const sucesso = controller.atualizarEstudante(id, novosDados);
    if (sucesso) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Estudante não encontrado' });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 6. Remover estudante
app.delete('/api/estudantes/:id', authMiddleware, (req, res) => {
  const removido = controller.removerEstudante(Number(req.params.id));
  if (removido) {
    res.json({ success: true, removido });
  } else {
    res.status(404).json({ error: 'Estudante não encontrado' });
  }
});

// 7. Buscar estudantes por nome
app.get('/api/busca', authMiddleware, (req, res) => {
  const { termo } = req.query;
  const resultados = controller.buscarEstudantesPorNome(termo);
  const comMedia = resultados.map(est => ({
      ...est,
      media: controller.calcularMedia(est.notas || [])
  }));
  res.json(comMedia);
});

// 8. Relatórios
app.get('/api/relatorios', authMiddleware, (req, res) => {
  const situacoes = controller.listarPorSituacao();
  const mediaTurma = controller.mediaTurma();
  const maiorMedia = controller.estudanteMaiorMedia();
  
  res.json({
      situacoes,
      mediaTurma,
      maiorMedia
  });
});

const PORT = 3333;
const server = app.listen(PORT, () => {
  console.log(`\n🚀 Servidor API web rodando com sucesso!`);
  console.log(`Abra o navegador em: http://localhost:${PORT}\n`);
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error(`\n❌ Erro: A porta ${PORT} já está sendo utilizada por outro programa.`);
    console.error(`Feche o outro programa ou mude a porta no arquivo src/server.js\n`);
    process.exit(1);
  } else {
    console.error('Erro inesperado no servidor:', e);
  }
});
