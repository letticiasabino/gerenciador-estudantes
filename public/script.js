// public/script.js

const API_URL = 'http://localhost:3333/api';
let authToken = '';

// Elementos DOM
const loginScreen = document.getElementById('login-screen');
const dashboardScreen = document.getElementById('dashboard-screen');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');

const navLinks = document.querySelectorAll('.nav-links li');
const views = document.querySelectorAll('.view');

const studentsTbody = document.getElementById('students-tbody');
const searchInput = document.getElementById('search-input');
const btnAddStudent = document.getElementById('btn-add-student');

const modalEstudante = document.getElementById('modal-estudante');
const formEstudante = document.getElementById('form-estudante');
const closeBtns = document.querySelectorAll('.close-modal-btn');

// --- Event Listeners Iniciais ---
loginForm.addEventListener('submit', handleLogin);
logoutBtn.addEventListener('submit', logout); // button click?
logoutBtn.addEventListener('click', logout);

navLinks.forEach(link => {
  link.addEventListener('click', (e) => switchView(e.target.dataset.view));
});

btnAddStudent.addEventListener('click', openAddModal);
formEstudante.addEventListener('submit', saveStudent);
closeBtns.forEach(btn => btn.addEventListener('click', closeModal));

searchInput.addEventListener('input', (e) => loadStudents(e.target.value));

// --- Funções de Autenticação ---
async function handleLogin(e) {
  e.preventDefault();
  const loginVal = document.getElementById('login').value;
  const senhaVal = document.getElementById('senha').value;

  try {
    const res = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login: loginVal, senha: senhaVal })
    });
    
    const data = await res.json();
    
    if (data.success) {
      authToken = data.token;
      loginError.textContent = '';
      showDashboard();
    } else {
      loginError.textContent = data.message || 'Erro ao fazer login.';
    }
  } catch (err) {
    loginError.textContent = 'Erro de conexão com o servidor.';
  }
}

function logout() {
  authToken = '';
  document.getElementById('login').value = '';
  document.getElementById('senha').value = '';
  dashboardScreen.classList.remove('active');
  loginScreen.classList.add('active');
}

function showDashboard() {
  loginScreen.classList.remove('active');
  dashboardScreen.classList.add('active');
  loadStudents();
  loadReports();
}

// --- Funções de Navegação ---
function switchView(viewId) {
  navLinks.forEach(link => link.classList.remove('active'));
  document.querySelector(`[data-view="${viewId}"]`).classList.add('active');
  
  views.forEach(view => view.classList.remove('active'));
  document.getElementById(`view-${viewId}`).classList.add('active');

  if (viewId === 'estudantes') loadStudents();
  if (viewId === 'relatorios') loadReports();
  if (viewId === 'dashboards') loadDashboards();
}

// --- Funções da API com Autenticação ---
async function apiFetch(endpoint, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${authToken}`,
    ...options.headers
  };
  
  const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
  if (res.status === 403 || res.status === 401) {
    logout();
    throw new Error('Sessão expirada');
  }
  return res.json();
}

// --- Listagem e Tabela ---
async function loadStudents(search = '') {
  try {
    const endpoint = search ? `/busca?termo=${encodeURIComponent(search)}` : '/estudantes';
    const estudantes = await apiFetch(endpoint);
    renderStudentsTable(estudantes);
  } catch (e) {
    console.error(e);
  }
}

function renderStudentsTable(estudantes) {
  studentsTbody.innerHTML = '';
  
  if (estudantes.length === 0) {
    studentsTbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">Nenhum estudante encontrado.</td></tr>';
    return;
  }

  estudantes.forEach(est => {
    let badgeClass = 'aprovado';
    let statusText = 'Aprovado';
    
    if (est.media < 5) { badgeClass = 'reprovado'; statusText = 'Reprovado'; }
    else if (est.media < 7) { badgeClass = 'recuperacao'; statusText = 'Recuperação'; }

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>#${est.id}</td>
      <td><strong>${est.nome}</strong></td>
      <td>${est.idade}</td>
      <td>${est.email || '-'}</td>
      <td>
        <span class="badge ${badgeClass}">${Number(est.media).toFixed(2)}</span>
      </td>
      <td class="action-buttons">
        <button class="btn icon-btn" title="Editar" onclick="openEditModal(${est.id})">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
        </button>
        <button class="btn icon-btn danger-btn" title="Remover" onclick="deleteStudent(${est.id})">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
        </button>
      </td>
    `;
    studentsTbody.appendChild(tr);
  });
}

// --- CRUD ---
function openAddModal() {
  document.getElementById('modal-title').textContent = 'Novo Estudante';
  formEstudante.reset();
  document.getElementById('estudante-id').value = '';
  modalEstudante.classList.add('active');
}

async function openEditModal(id) {
  try {
    const est = await apiFetch(`/estudantes/${id}`);
    document.getElementById('modal-title').textContent = 'Editar Estudante';
    document.getElementById('estudante-id').value = est.id;
    document.getElementById('est-nome').value = est.nome;
    document.getElementById('est-idade').value = est.idade;
    document.getElementById('est-email').value = est.email || '';
    document.getElementById('est-notas').value = (est.notas || []).join(', ');
    modalEstudante.classList.add('active');
  } catch (e) {
    alert('Erro ao carregar estudante.');
  }
}

function closeModal() {
  modalEstudante.classList.remove('active');
}

async function saveStudent(e) {
  e.preventDefault();
  const id = document.getElementById('estudante-id').value;
  const nome = document.getElementById('est-nome').value;
  const idade = document.getElementById('est-idade').value;
  const email = document.getElementById('est-email').value;
  
  const notasStr = document.getElementById('est-notas').value;
  let notas = [];
  if (notasStr.trim() !== '') {
    notas = notasStr.split(',').map(n => Number(n.trim())).filter(n => !isNaN(n));
  }

  const payload = { nome, idade, email, notas };

  try {
    if (id) {
      await apiFetch(`/estudantes/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await apiFetch(`/estudantes`, { method: 'POST', body: JSON.stringify(payload) });
    }
    closeModal();
    loadStudents();
    loadReports();
  } catch (e) {
    alert('Erro ao salvar estudante. Verifique se as notas estão entre 0 e 10.');
  }
}

async function deleteStudent(id) {
  if (!confirm('Tem certeza que deseja remover este estudante?')) return;
  try {
    await apiFetch(`/estudantes/${id}`, { method: 'DELETE' });
    loadStudents();
    loadReports();
  } catch (e) {
    alert('Erro ao excluir estudante.');
  }
}

// --- Relatórios ---
async function loadReports() {
  try {
    const data = await apiFetch('/relatorios');
    
    document.getElementById('media-turma-val').textContent = data.mediaTurma.toFixed(2);
    
    if (data.maiorMedia) {
      document.getElementById('melhor-aluno-val').textContent = data.maiorMedia.nome;
      const m = Number(data.maiorMedia.media || 0).toFixed(2);
      document.getElementById('melhor-aluno-media').textContent = `Média: ${m}`;
    } else {
      document.getElementById('melhor-aluno-val').textContent = '-';
      document.getElementById('melhor-aluno-media').textContent = '';
    }

    renderSituacaoList('list-aprovados', data.situacoes.aprovados);
    renderSituacaoList('list-recuperacao', data.situacoes.recuperacao);
    renderSituacaoList('list-reprovados', data.situacoes.reprovados);
    
  } catch (e) {
    console.error('Erro ao carregar relatórios', e);
  }
}

function renderSituacaoList(elementId, list) {
  const ul = document.getElementById(elementId);
  ul.innerHTML = '';
  if (list.length === 0) {
    ul.innerHTML = '<li style="color: var(--text-muted)">Nenhum aluno</li>';
    return;
  }
  
  list.forEach(est => {
    const m = Number(est.media || 0).toFixed(2);
    ul.innerHTML += `<li><span>${est.nome}</span> <strong>${m}</strong></li>`;
  });
}

// --- Dashboards (Chart.js) ---
let chartSituacao = null;
let chartIdade = null;
let chartMedias = null;

Chart.defaults.color = '#94a3b8';
Chart.defaults.font.family = "'Inter', sans-serif";

async function loadDashboards() {
  try {
    const [relatorios, estudantes] = await Promise.all([
      apiFetch('/relatorios'),
      apiFetch('/estudantes')
    ]);

    renderChartSituacao(relatorios.situacoes);
    renderChartIdade(estudantes);
    renderChartMedias(estudantes);
  } catch (e) {
    console.error('Erro ao carregar dashboards', e);
  }
}

function renderChartSituacao(situacoes) {
  const ctx = document.getElementById('chart-situacao').getContext('2d');
  if (chartSituacao) chartSituacao.destroy();

  const data = [
    situacoes.aprovados.length,
    situacoes.recuperacao.length,
    situacoes.reprovados.length
  ];

  chartSituacao = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Aprovados', 'Recuperação', 'Reprovados'],
      datasets: [{
        data: data,
        backgroundColor: ['rgba(16, 185, 129, 0.8)', 'rgba(245, 158, 11, 0.8)', 'rgba(239, 68, 68, 0.8)'],
        borderColor: ['#10b981', '#f59e0b', '#ef4444'],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });
}

function renderChartIdade(estudantes) {
  const ctx = document.getElementById('chart-idade').getContext('2d');
  if (chartIdade) chartIdade.destroy();

  // Agrupar por idade
  const ageMap = {};
  estudantes.forEach(est => {
    ageMap[est.idade] = (ageMap[est.idade] || 0) + 1;
  });

  const labels = Object.keys(ageMap).sort((a, b) => Number(a) - Number(b));
  const data = labels.map(label => ageMap[label]);

  chartIdade = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: labels.map(l => l + ' anos'),
      datasets: [{
        data: data,
        backgroundColor: [
          '#3b82f6', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#14b8a6', '#06b6d4'
        ]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });
}

function renderChartMedias(estudantes) {
  const ctx = document.getElementById('chart-medias').getContext('2d');
  if (chartMedias) chartMedias.destroy();

  // Ordenar por média decrescente para um gráfico mais bonito
  const ordenados = [...estudantes].sort((a, b) => Number(b.media) - Number(a.media));
  
  const labels = ordenados.map(est => est.nome.split(' ')[0]);
  const data = ordenados.map(est => Number(est.media));

  chartMedias = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Média',
        data: data,
        backgroundColor: 'rgba(59, 130, 246, 0.6)',
        borderColor: '#3b82f6',
        borderWidth: 1,
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 10
        }
      }
    }
  });
}
