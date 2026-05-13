// ══════════════════════════════════════════════
//  DTF — app.js  (versão completa)
// ══════════════════════════════════════════════

/* ── DADOS ──────────────────────────────────── */

const PAGE_TITLES = {
  landing: 'DTF',
  inicio: 'Início',
  feed: 'Feed',
  conversas: 'Conversas',
  recomendacoes: 'Recomendações',
  perfil: 'Meu Perfil'
};

// Posts do Início e Feed
const ALL_POSTS = [
  {
    id: 1, author: 'Marco Ferreira', initials: 'MF', color: '#6E1F28',
    time: 'há 23 minutos', tag: 'Análise', categoria: 'analise',
    title: "A solidão como estética em 'O Sétimo Selo' de Bergman",
    excerpt: "Quando Antonius Block enfrenta a Morte numa partida de xadrez, Bergman não fala apenas de fé — ele constrói uma meditação visual sobre o vazio existencial que ressoa até hoje.",
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80',
    likes: 142, comments: 37, ordem_recente: 1, ordem_paravocê: 2
  },
  {
    id: 2, author: 'Lara Coelho', initials: 'LC', color: '#4a5568',
    time: 'há 1 hora', tag: 'Filosofia', categoria: 'filosofia',
    title: "Nietzsche e o Cinema Contemporâneo: O Eterno Retorno em 'Birdman'",
    excerpt: "A estrutura circular de Birdman dialoga diretamente com a ideia nietzscheana de eterno retorno. Riggan Thomson não apenas revive sua glória passada — ele é condenado a repeti-la indefinidamente.",
    image: null,
    likes: 98, comments: 24, ordem_recente: 2, ordem_paravocê: 1
  },
  {
    id: 3, author: 'Ricardo Santos', initials: 'RS', color: '#2d5a3d',
    time: 'há 3 horas', tag: 'CineClub', categoria: 'cineclub',
    title: "Sessão desta semana: 'Stalker' de Tarkovsky — Uma Filosofia do Desejo",
    excerpt: "A Zona em Stalker não é um lugar geográfico — é o interior da consciência humana. Tarkovsky cria um labirinto moral onde o desejo mais verdadeiro de cada personagem é o que os destrói.",
    image: 'https://images.unsplash.com/photo-1542759564-7ccbb6ac450a?w=800&q=80',
    likes: 204, comments: 89, ordem_recente: 3, ordem_paravocê: 3
  },
  {
    id: 4, author: 'Ana Paula', initials: 'AP', color: '#5a4a28',
    time: 'há 5 horas', tag: 'Recomendação', categoria: 'analise',
    title: "10 filmes para quem quer entender o Existencialismo Francês",
    excerpt: "De Sartre a Camus, o cinema francês dos anos 60 é um manual visual de filosofia existencialista. Esta lista vai da 'Nouvelle Vague' até as produções contemporâneas que ainda carregam esse DNA.",
    image: null,
    likes: 317, comments: 52, ordem_recente: 4, ordem_paravocê: 4
  },
  {
    id: 5, author: 'Felipe Nunes', initials: 'FN', color: '#6E1F28',
    time: 'há 6 horas', tag: 'Análise', categoria: 'analise',
    title: "Fassbinder e a Crueldade Cotidiana: Amor como Dominação",
    excerpt: "Em 'Medo devora a alma', Fassbinder expõe as estruturas opressivas escondidas nos afetos mais íntimos. Um cinema que dói porque é verdadeiro.",
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80',
    likes: 73, comments: 18, ordem_recente: 5, ordem_paravocê: 5
  },
  {
    id: 6, author: 'Gabriel Torres', initials: 'GT', color: '#2d5a3d',
    time: 'há 8 horas', tag: 'Filosofia', categoria: 'filosofia',
    title: "Wabi-sabi e o cinema de Ozu: A beleza do impermanente",
    excerpt: "As transições de Ozu — os famosos 'pillow shots' — são meditações sobre a impermanência. Cada cena tem a quietude de um jardim zen.",
    image: null,
    likes: 188, comments: 41, ordem_recente: 6, ordem_paravocê: 6
  }
];

// Conversas únicas por interlocutor
const CONVERSATIONS = {
  lara: {
    name: 'Lara Coelho', initials: 'LC', color: '#4a5568', status: 'Online agora',
    messages: [
      { sent: false, text: 'Você viu a análise do Tarkovsky que postei?', time: '10:22' },
      { sent: true, text: "Vi sim! Achei incrível como você conectou o 'Espelho' com as ideias de Bergson sobre memória.", time: '10:24' },
      { sent: false, text: 'Exatamente! A temporalidade em Tarkovsky é completamente bergsoniana — o tempo como duração pura, não como sequência linear.', time: '10:25' },
      { sent: true, text: "Isso me faz pensar em como 'Solaris' usa o espaço como espelho do inconsciente. A estação orbital é a mente do Kelvin.", time: '10:27' },
      { sent: false, text: 'Perfeito! E aí entra Freud vs Jung — Tarkovsky parece mais junguiano, com os arquétipos emergindo do planeta.', time: '10:28' },
      { sent: true, text: 'Preciso escrever um post sobre isso 😊 Vou citar você!', time: '10:30' }
    ]
  },
  cineclub: {
    name: 'CineClub DTF', initials: 'CC', color: '#6E1F28', status: 'Online agora',
    messages: [
      { sent: false, text: '📽 Pessoal! Próxima sessão: Stalker (Tarkovsky) — quarta às 20h.', time: '09:00' },
      { sent: false, text: 'Tema central: A Zona como metáfora da consciência. Venham preparados!', time: '09:01' },
      { sent: true, text: 'Já revi o filme ontem. Incrível cada vez mais.', time: '09:45' },
      { sent: false, text: 'Ótimo! Vamos ter um debate sobre desejo e autodestruição nos personagens.', time: '09:47' },
      { sent: false, text: 'Alguém quer indicar leitura prévia? Sugiro o ensaio "Esculpir o Tempo" do próprio Tarkovsky.', time: '09:50' },
      { sent: true, text: 'Leitura perfeita! Já li duas vezes 📚', time: '10:02' }
    ]
  },
  marco: {
    name: 'Marco Ferreira', initials: 'MF', color: '#6E1F28', status: 'Visto há 22 min',
    messages: [
      { sent: false, text: 'Oi! Você leu minha análise do Sétimo Selo?', time: '09:10' },
      { sent: true, text: 'Li sim! Muito bem escrita. A parte sobre a cena de xadrez foi brilhante.', time: '09:15' },
      { sent: false, text: 'Obrigado! Bergman é inigualável nessa questão da morte como personagem.', time: '09:16' },
      { sent: true, text: 'Com certeza. Você já pensou em escrever sobre Persona também?', time: '09:20' },
      { sent: false, text: 'Tô planejando! A dualidade das identidades ali é fascinante.', time: '09:22' }
    ]
  },
  cinebr: {
    name: 'Cinéfilos BR', initials: 'CB', color: '#2d4a6e', status: 'Online agora',
    messages: [
      { sent: false, text: 'Alguém assistiu Jeanne Dielman aqui?', time: '08:00' },
      { sent: false, text: 'Aquelas 3h20 mudam qualquer um.', time: '08:01' },
      { sent: true, text: 'Assisti ano passado. Uma das experiências mais intensas do cinema.', time: '08:30' },
      { sent: false, text: 'A repetição das tarefas domésticas como violência silenciosa... Akerman é genial.', time: '08:32' },
      { sent: false, text: 'Tem plano de exibição em SP esse mês! Alguém quer ir?', time: '08:35' },
      { sent: true, text: 'Quero demais! Me mandá o link quando sair.', time: '08:40' },
      { sent: false, text: '🎬 Link: eventoscine.com.br/akerman — Próxima sexta às 19h.', time: '08:45' }
    ]
  },
  ricardo: {
    name: 'Ricardo Santos', initials: 'RS', color: '#2d5a3d', status: 'Visto há 3 h',
    messages: [
      { sent: true, text: 'Ricardo, vi sua sessão do CineClub sobre Stalker. Incrível!', time: '07:00' },
      { sent: false, text: 'Boa! Fico feliz que tenha curtido 😊', time: '07:30' },
      { sent: true, text: 'O plano-sequência do início é magistral né?', time: '07:31' },
      { sent: false, text: 'Sim! O O plano-sequência é magistral. Tarkovsky levou dias pra filmar aquela cena.', time: '07:35' }
    ]
  },
  sofia: {
    name: 'Sofia Melo', initials: 'SM', color: '#5a4a28', status: 'Online agora',
    messages: [
      { sent: false, text: 'Você leu Sartre e Cinema? Recomendo muito.', time: '06:00' },
      { sent: true, text: 'Não ainda! É aquele do Hayman?', time: '06:30' },
      { sent: false, text: 'Sim! Analisa a influência do existencialismo na Nouvelle Vague.', time: '06:31' },
      { sent: true, text: 'Vou comprar! Você tem no digital?', time: '06:35' },
      { sent: false, text: 'Tenho o PDF! Te mando agora 📄', time: '06:36' }
    ]
  }
};

// Dados de recomendações
const RECOM_DATA = [
  {
    tipo: 'filmes', title: 'A Palavra (Ordet)', meta: 'Carl Theodor Dreyer · 1955 · 126 min',
    rating: 9.1, desc: 'Uma meditação sobre fé, morte e redenção ambientada numa fazenda dinamarquesa. Dreyer filma o milagre sem truques — e por isso ele convence.',
    tags: ['Fé', 'Milagre', 'Dinamarca'], por: 'Marco F.',
    img: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=600&q=80', badge: '🎬 Filme'
  },
  {
    tipo: 'livros', title: 'O Mito de Sísifo', meta: 'Albert Camus · 1942',
    rating: 9.4, desc: 'O ensaio fundacional do absurdismo. Camus pergunta por que não nos suicidamos — e a resposta transforma nossa relação com a existência.',
    tags: ['Absurdo', 'Existencialismo', 'Filosofia'], por: 'Lara C.',
    img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80', badge: '📚 Livro'
  },
  {
    tipo: 'filmes', title: 'A Aventura (L\'Avventura)', meta: 'Michelangelo Antonioni · 1960 · 143 min',
    rating: 8.7, desc: 'Uma mulher desaparece e sua busca torna-se irrelevante. Antonioni descreveu a crise existencial da modernidade com precisão cirúrgica.',
    tags: ['Alienação', 'Modernidade', 'Itália'], por: 'Sofia M.',
    img: 'https://images.unsplash.com/photo-1542759564-7ccbb6ac450a?w=600&q=80', badge: '🎬 Filme'
  },
  {
    tipo: 'filosofia', title: 'Ser e Tempo', meta: 'Martin Heidegger · 1927',
    rating: 9.6, desc: 'A obra mais influente da filosofia do século XX. Heidegger questiona o sentido do Ser — e nossa relação com o tempo, a morte e a existência.',
    tags: ['Ontologia', 'Ser', 'Alemanha'], por: 'Felipe N.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', badge: '📚 Livro'
  },
  {
    tipo: 'filmes', title: 'Persona', meta: 'Ingmar Bergman · 1966 · 83 min',
    rating: 9.3, desc: 'Uma atriz que decide parar de falar e a enfermeira que a cuida se fundem numa única identidade. O cinema como espelho da psique.',
    tags: ['Identidade', 'Psicologia', 'Arte'], por: 'Ana P.',
    img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80', badge: '🎬 Filme'
  },
  {
    tipo: 'livros', title: 'A Câmera Stylo', meta: 'Alexandre Astruc · 1948',
    rating: 8.5, desc: 'O ensaio que definiu o cinema como linguagem literária e lançou as bases da Nouvelle Vague. Um texto fundacional da teoria do cinema.',
    tags: ['Teoria', 'Cinema', 'Auteur'], por: 'Ricardo S.',
    img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80', badge: '📚 Livro'
  },
  {
    tipo: 'diretores', title: 'Ingmar Bergman', meta: 'Diretor · 1918–2007',
    rating: 9.8, desc: 'O maior explorador da alma humana no cinema. De O Sétimo Selo a Cenas de um Casamento, Bergman nunca poupou o espectador da verdade.',
    tags: ['Suécia', 'Existencialismo', 'Clássico'], por: 'Marco F.',
    img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80', badge: '🎥 Diretor'
  },
  {
    tipo: 'filosofia', title: 'O Ser e o Nada', meta: 'Jean-Paul Sartre · 1943',
    rating: 9.2, desc: 'A obra central do existencialismo ateu. Sartre define a liberdade como condenação e a má-fé como nosso maior pecado filosófico.',
    tags: ['Liberdade', 'Existencialismo', 'França'], por: 'Lara C.',
    img: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80', badge: '🧠 Filosofia'
  },
  {
    tipo: 'diretores', title: 'Andrei Tarkovsky', meta: 'Diretor · 1932–1986',
    rating: 9.7, desc: 'O poeta do cinema russo. Stalker, O Espelho e Solaris são obras que não se assiste — se habita. Cada frame é uma contemplação.',
    tags: ['Rússia', 'Poesia', 'Tempo'], por: 'Ricardo S.',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80', badge: '🎥 Diretor'
  }
];

let currentConv = 'lara';
let currentRecomFilter = 'todos';
let composerImageSrc = null;
let composerFilme = null;
let userPosts = []; // posts criados pelo usuário

/* ── NAVEGAÇÃO ────────────────────────────── */

function navigateTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link-item[data-page]').forEach(l => l.classList.remove('active'));

  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  const link = document.querySelector(`.nav-link-item[data-page="${pageId}"]`);
  if (link) link.classList.add('active');

  const titleEl = document.getElementById('page-title-text');
  if (titleEl) titleEl.textContent = PAGE_TITLES[pageId] || pageId;

  // Inicializa conteúdo da página
  if (pageId === 'inicio') renderPosts('inicio', 'popular');
  if (pageId === 'feed')   renderPosts('feed', 'todos');
  if (pageId === 'conversas') loadConversation(currentConv);
  if (pageId === 'recomendacoes') renderRecom('todos');
}

/* ── FILTROS ──────────────────────────────── */

function setFilter(group, btn, filter) {
  const groupEl = document.getElementById(group + '-filter-group');
  if (!groupEl) return;
  groupEl.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderPosts(group, filter);
}

function setRecomFilter(btn, filter) {
  document.querySelectorAll('#recom-filter-group .filter-chip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderRecom(filter);
}

function setProfileTab(btn, tab) {
  document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.profile-tab-content').forEach(c => c.style.display = 'none');
  const content = document.getElementById('profile-tab-' + tab);
  if (content) content.style.display = 'block';
}

/* ── RENDERIZAR POSTS ─────────────────────── */

function renderPosts(page, filter) {
  const container = document.getElementById('posts-' + page);
  if (!container) return;

  let posts = [...ALL_POSTS, ...userPosts];

  // Filtragem
  if (page === 'feed' && filter !== 'todos') {
    posts = posts.filter(p => p.categoria === filter);
  }

  // Ordenação
  if (filter === 'recente') {
    posts = posts.sort((a,b) => a.ordem_recente - b.ordem_recente);
  } else if (filter === 'paravocê') {
    posts = posts.sort((a,b) => a.ordem_paravocê - b.ordem_paravocê);
  } else {
    posts = posts.sort((a,b) => b.likes - a.likes);
  }

  container.innerHTML = posts.map(p => buildPostHTML(p)).join('');
}

function buildPostHTML(p) {
  const imgHTML = p.image
    ? `<div class="post-image"><img src="${p.image}" alt="" /></div>`
    : '';
  return `
    <div class="post-card" data-post-id="${p.id}">
      <div class="post-header">
        <div class="post-author">
          <div class="post-avatar" style="background:${p.color};">${p.initials}</div>
          <div class="post-author-info">
            <span class="post-author-name">${p.author}</span>
            <span class="post-time">${p.time}</span>
          </div>
        </div>
        <button class="post-more-btn" onclick="showToast('Opções do post em breve!')">···</button>
      </div>
      <span class="post-tag">${p.tag}</span>
      <h3 class="post-title">${p.title}</h3>
      <p class="post-excerpt">${p.excerpt}</p>
      ${imgHTML}
      <div class="post-footer">
        <div class="post-actions">
          <button class="action-btn" data-like data-post="${p.id}" onclick="toggleLike(this,${p.likes})">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            <span class="like-count">${p.likes}</span>
          </button>
          <button class="action-btn" onclick="showToast('Abrindo comentários…')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            ${p.comments}
          </button>
        </div>
        <div class="post-save-share">
          <button class="action-btn" onclick="toggleSave(this)">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          </button>
          <button class="action-btn" onclick="showToast('Link copiado! 🔗')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          </button>
        </div>
      </div>
    </div>`;
}

/* ── RENDERIZAR RECOMENDAÇÕES ─────────────── */

function renderRecom(filter) {
  const grid = document.getElementById('recom-grid');
  if (!grid) return;
  const items = filter === 'todos' ? RECOM_DATA : RECOM_DATA.filter(r => r.tipo === filter);
  grid.innerHTML = items.map(r => `
    <div class="recom-card">
      <div class="card-image">
        <img src="${r.img}" alt="${r.title}" />
        <div class="card-type-badge">${r.badge}</div>
        <div class="card-rating-badge">⭐ ${r.rating}</div>
      </div>
      <div class="card-body">
        <div class="card-title">${r.title}</div>
        <div class="card-meta-line">${r.meta}</div>
        <p class="card-desc">${r.desc}</p>
        <div class="card-tags">${r.tags.map(t => `<span class="card-tag">${t}</span>`).join('')}</div>
        <div class="card-footer">
          <span class="card-por">por <span>${r.por}</span></span>
          <button class="btn-salvar" onclick="toggleSaveRecom(this)">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg> Salvar
          </button>
        </div>
      </div>
    </div>`).join('');
}

/* ── CONVERSAS ────────────────────────────── */

function loadConversation(convId) {
  currentConv = convId;
  const conv = CONVERSATIONS[convId];
  if (!conv) return;

  // header
  const userInfo = document.getElementById('chat-user-info');
  if (userInfo) {
    userInfo.innerHTML = `
      <div class="conv-avatar" style="background:${conv.color};width:36px;height:36px;font-size:12px;">
        ${conv.initials}<div class="online-dot"></div>
      </div>
      <div>
        <span class="chat-user-name">${conv.name}</span>
        <span class="chat-status">${conv.status}</span>
      </div>`;
  }

  // update call modal names
  const callName = document.getElementById('call-name-display');
  const videoName = document.getElementById('video-name-display');
  const callAvatar = document.getElementById('call-avatar-display');
  if (callName) callName.textContent = conv.name;
  if (videoName) videoName.textContent = conv.name;
  if (callAvatar) callAvatar.textContent = conv.initials;

  // messages
  renderMessages(convId);
}

function renderMessages(convId) {
  const area = document.getElementById('chat-messages-area');
  if (!area) return;
  const conv = CONVERSATIONS[convId];
  if (!conv) return;

  area.innerHTML = conv.messages.map(m => `
    <div class="msg-group" style="align-items:${m.sent ? 'flex-end' : 'flex-start'};">
      <div class="message ${m.sent ? 'msg-sent' : 'msg-received'}">${m.text}</div>
      <div class="msg-time ${m.sent ? 'sent' : ''}">${m.time}</div>
    </div>`).join('');

  area.scrollTop = area.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById('chat-input');
  if (!input || !input.value.trim()) return;
  const text = input.value.trim();
  const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  CONVERSATIONS[currentConv].messages.push({ sent: true, text, time: now });
  renderMessages(currentConv);
  input.value = '';

  // Auto resposta
  setTimeout(() => {
    const respostas = [
      'Que ponto interessante! Preciso pensar mais sobre isso.',
      'Concordo totalmente! Bergman realmente era único.',
      'Você me fez querer rever o filme agora 😊',
      'Exatamente! É o que eu ia dizer.',
      'Essa perspectiva é fascinante. Você já escreveu sobre isso?'
    ];
    const r = respostas[Math.floor(Math.random() * respostas.length)];
    const nowR = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    CONVERSATIONS[currentConv].messages.push({ sent: false, text: r, time: nowR });
    renderMessages(currentConv);
  }, 1200);
}

function filterConvs(query) {
  const items = document.querySelectorAll('.conv-item');
  items.forEach(item => {
    const name = item.querySelector('.conv-name')?.textContent.toLowerCase() || '';
    item.style.display = name.includes(query.toLowerCase()) ? '' : 'none';
  });
}

/* ── COMPOSER ─────────────────────────────── */

function publishPost() {
  const textarea = document.getElementById('composer-text');
  if (!textarea) return;
  const text = textarea.value.trim();
  if (!text) { showToast('Escreva algo antes de publicar!'); return; }

  const newPost = {
    id: Date.now(), author: 'Meu Perfil', initials: 'EU', color: '#6E1F28',
    time: 'agora mesmo', tag: composerFilme ? 'Filme' : 'Post',
    categoria: 'analise',
    title: text.substring(0, 80) + (text.length > 80 ? '…' : ''),
    excerpt: text,
    image: composerImageSrc,
    likes: 0, comments: 0, ordem_recente: 0, ordem_paravocê: 0
  };
  userPosts.unshift(newPost);
  textarea.value = '';
  removeComposerImage();
  removeComposerFilme();
  renderPosts('inicio', 'recente');
  showToast('Post publicado com sucesso! 🎉');
  // Update stat
  const stat = document.getElementById('stat-publicacoes');
  if (stat) stat.textContent = parseInt(stat.textContent) + 1;
}

function previewImage(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const preview = document.getElementById('image-preview-area');
    const img = document.getElementById('image-preview-img');
    if (preview && img) {
      img.src = e.target.result;
      preview.style.display = 'block';
    }
  };
  reader.readAsDataURL(file);
}

function confirmImageUpload() {
  const img = document.getElementById('image-preview-img');
  if (!img || !img.src) { showToast('Escolha uma imagem primeiro!'); return; }
  composerImageSrc = img.src;
  const previewArea = document.getElementById('composer-img-preview');
  const composerImg = document.getElementById('composer-img-el');
  if (previewArea && composerImg) {
    composerImg.src = composerImageSrc;
    previewArea.style.display = 'block';
  }
  closeModal('modal-image-upload');
  showToast('Imagem adicionada ao post ✓');
}

function removeComposerImage() {
  composerImageSrc = null;
  const p = document.getElementById('composer-img-preview');
  if (p) p.style.display = 'none';
}

function selectFilme(title) {
  composerFilme = title;
  const tag = document.getElementById('composer-filme-tag');
  const label = document.getElementById('composer-filme-label');
  if (tag && label) {
    label.textContent = '🎬 ' + title;
    tag.style.display = 'flex';
  }
  closeModal('modal-add-filme');
  showToast(`Filme "${title}" vinculado ✓`);
}

function removeComposerFilme() {
  composerFilme = null;
  const tag = document.getElementById('composer-filme-tag');
  if (tag) tag.style.display = 'none';
}

function filterFilmes(query) {
  document.querySelectorAll('.filme-option').forEach(opt => {
    opt.style.display = opt.textContent.toLowerCase().includes(query.toLowerCase()) ? '' : 'none';
  });
}

/* ── AÇÕES DE POSTS ───────────────────────── */

function toggleLike(btn, originalCount) {
  const isLiked = btn.classList.toggle('liked');
  const countEl = btn.querySelector('.like-count');
  if (countEl) {
    let c = parseInt(countEl.textContent);
    countEl.textContent = isLiked ? c + 1 : c - 1;
  }
  if (isLiked) {
    btn.querySelector('svg').setAttribute('fill', 'var(--vinho-light)');
    btn.querySelector('svg').setAttribute('stroke', 'var(--vinho-light)');
  } else {
    btn.querySelector('svg').setAttribute('fill', 'none');
    btn.querySelector('svg').setAttribute('stroke', 'currentColor');
  }
}

function toggleSave(btn) {
  const saved = btn.classList.toggle('saved');
  const svg = btn.querySelector('svg path');
  if (svg) svg.setAttribute('fill', saved ? 'var(--vinho-light)' : 'none');
  showToast(saved ? 'Post salvo! ✓' : 'Post removido dos salvos');
}

function toggleSaveRecom(btn) {
  const saved = btn.dataset.saved === '1';
  btn.dataset.saved = saved ? '0' : '1';
  btn.innerHTML = saved
    ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg> Salvar'
    : '<svg width="12" height="12" viewBox="0 0 24 24" fill="var(--vinho-light)" stroke="var(--vinho-light)" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg> Salvo';
  showToast(saved ? 'Removido dos salvos' : 'Salvo na biblioteca ✓');
}

/* ── FOLLOW ───────────────────────────────── */

document.addEventListener('click', e => {
  const btn = e.target.closest('.btn-follow');
  if (!btn) return;
  const following = btn.dataset.following === '1';
  btn.dataset.following = following ? '0' : '1';
  btn.textContent = following ? '+' : '✓';
  btn.style.background = following ? '' : 'var(--vinho)';
  btn.style.borderColor = following ? '' : 'var(--vinho)';
  btn.style.color = following ? '' : '#fff';
  showToast(following ? 'Deixou de seguir' : 'Seguindo agora! ✓');
});

/* ── PERFIL ───────────────────────────────── */

function saveProfile() {
  const name = document.getElementById('edit-name')?.value || '';
  const handle = document.getElementById('edit-handle')?.value || '';
  const bio = document.getElementById('edit-bio')?.value || '';
  const location = document.getElementById('edit-location')?.value || '';
  const site = document.getElementById('edit-site')?.value || '';

  const nameEl = document.getElementById('profile-name-display');
  const handleEl = document.getElementById('profile-handle-display');
  const bioEl = document.getElementById('profile-bio-display');
  const locEl = document.getElementById('profile-location-display');
  const siteEl = document.getElementById('profile-site-display');
  const sidebarName = document.getElementById('sidebar-username');

  if (nameEl) nameEl.textContent = name;
  if (handleEl) handleEl.textContent = handle + ' · DTF desde 2024';
  if (bioEl) bioEl.textContent = bio;
  if (locEl) locEl.textContent = location;
  if (siteEl) siteEl.textContent = site;
  if (sidebarName) sidebarName.textContent = name;

  closeModal('modal-edit-profile');
  showToast('Perfil atualizado com sucesso ✓');
}

function selectBanner(gradient) {
  const banner = document.getElementById('profile-banner');
  if (banner) banner.style.background = gradient;
  closeModal('modal-edit-banner');
  showToast('Banner atualizado ✓');
}

/* ── PESQUISA ─────────────────────────────── */

function runSearch(query) {
  const results = document.getElementById('search-results');
  if (!results) return;
  if (!query.trim()) {
    results.innerHTML = '<p class="modal-hint">Digite para buscar…</p>';
    return;
  }

  const items = [
    ...ALL_POSTS.map(p => ({ type: 'Post', label: p.title, icon: '📝' })),
    ...RECOM_DATA.map(r => ({ type: r.badge.replace(/[^\w\s]/gi,'').trim(), label: r.title, icon: '⭐' })),
    { type: 'Pessoa', label: 'Marco Ferreira', icon: '👤' },
    { type: 'Pessoa', label: 'Lara Coelho', icon: '👤' },
    { type: 'Pessoa', label: 'Ricardo Santos', icon: '👤' },
    { type: 'Tag', label: '#Bergman', icon: '🏷' },
    { type: 'Tag', label: '#Tarkovsky', icon: '🏷' },
    { type: 'Tag', label: '#NouvelleVague', icon: '🏷' },
  ].filter(i => i.label.toLowerCase().includes(query.toLowerCase()));

  if (!items.length) {
    results.innerHTML = '<p class="modal-hint">Nenhum resultado encontrado.</p>';
    return;
  }

  results.innerHTML = items.slice(0, 8).map(i => `
    <div class="search-result-item" onclick="closeModal('modal-search');showToast('Abrindo: ${i.label.substring(0,30)}…')">
      <span>${i.icon}</span>
      <span style="flex:1;color:var(--texto);">${i.label}</span>
      <span class="search-result-tag">${i.type}</span>
    </div>`).join('');
}

/* ── MODAIS ───────────────────────────────── */

function openModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add('open');
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove('open');
}

/* ── TOAST ────────────────────────────────── */

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ── INIT ─────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  // Navegação por data-page em qualquer elemento
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-page]');
    if (!el) return;
    // Não interceptar links externos
    if (el.tagName === 'A' && el.href && !el.href.includes('#')) return;
    e.preventDefault();
    navigateTo(el.dataset.page);
  });

  // Fechar modal pelo botão data-close
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-close]');
    if (btn) closeModal(btn.dataset.close);
    // Fechar clicando fora do modal-box
    if (e.target.classList.contains('modal-overlay')) {
      e.target.classList.remove('open');
    }
  });

  // Pesquisa
  document.getElementById('btn-search-open')?.addEventListener('click', () => {
    openModal('modal-search');
    setTimeout(() => document.getElementById('search-field')?.focus(), 100);
  });

  // Notificações
  document.getElementById('btn-notif-open')?.addEventListener('click', () => {
    openModal('modal-notif');
    // Zerar badge
    const badge = document.getElementById('notif-badge');
    if (badge) badge.style.display = 'none';
  });

  // Sair
  document.getElementById('btn-logout')?.addEventListener('click', e => {
    e.preventDefault();
    openModal('modal-logout');
  });

  // Conversa: clique em item
  document.querySelectorAll('.conv-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.conv-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      // Remove badge
      const badge = item.querySelector('.conv-badge');
      if (badge) badge.remove();
      loadConversation(item.dataset.conv);
    });
  });

  // Chat send
  const sendBtn = document.getElementById('btn-send-msg');
  const chatInput = document.getElementById('chat-input');
  sendBtn?.addEventListener('click', sendMessage);
  chatInput?.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } });

  // Chamadas
  document.getElementById('btn-voice-call')?.addEventListener('click', () => openModal('modal-call'));
  document.getElementById('btn-video-call')?.addEventListener('click', () => openModal('modal-video'));
  document.getElementById('btn-msg-options')?.addEventListener('click', () => openModal('modal-msg-options'));

  // Sidebar user card → perfil
  document.querySelector('.user-card[data-page]')?.addEventListener('click', () => navigateTo('perfil'));

  // Iniciar na landing
  navigateTo('landing');
});
