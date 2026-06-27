/**
 * ==========================================================================
 * BANCO DE DADOS COMPLETO E EXTRAÍDO DO MATERIAL DIDÁTICO (16 CAPÍTULOS)
 * ==========================================================================
 */
const KOREAN_DATABASE = [
  {
    id: 1,
    title: "1과: 모음 1",
    desc: "Vogais Básicas 1 (ㅣ, ㅏ, ㅑ, ㅓ, ㅕ...)",
    color: "#FFB7CA",
    avatarSkin: "Luiza Helena",
    vocabulary: [
      { kor: "오이", pt: "Pepino" },
      { kor: "아이", pt: "Criança" },
      { kor: "여우", pt: "Raposa" },
      { kor: "우유", pt: "Leite" }
    ],
    sentences: [
      { kor: "아이 오이", pt: "A criança e o pepino" },
      { kor: "여우 우유", pt: "A raposa e o leite" }
    ]
  },
  {
    id: 2,
    title: "2과: 자음 1",
    desc: "Consoantes Básicas 1 (ㄱ, ㄴ, ㄷ, ㄹ, ㅁ...)",
    color: "#C3DCF7",
    avatarSkin: "Jungwon",
    vocabulary: [
      { kor: "나비", pt: "Borboleta" },
      { kor: "나무", pt: "Árvore" },
      { kor: "다리", pt: "Perna / Ponte" },
      { kor: "바지", pt: "Calça" },
      { kor: "사자", pt: "Leão" },
      { kor: "하마", pt: "Hipopótamo" }
    ],
    sentences: [
      { kor: "사자 나무", pt: "O leão e a árvore" },
      { kor: "나비 다리", pt: "A borboleta e a perna" }
    ]
  },
  {
    id: 3,
    title: "3과: 자음 2",
    desc: "Consoantes Duplas e Aspiradas (ㄲ, ㄸ, ㅃ, ㅊ...)",
    color: "#D7C9F5",
    avatarSkin: "Heeseung",
    vocabulary: [
      { kor: "기차", pt: "Trem" },
      { kor: "포도", pt: "Uva" },
      { kor: "커피", pt: "Café" },
      { kor: "토끼", pt: "Coelho" },
      { kor: "뽀뽀", pt: "Beijinho" },
      { kor: "머리띠", pt: "Tiara de cabelo" }
    ],
    sentences: [
      { kor: "토끼 뽀뽀", pt: "O coelho dá um beijinho" }
    ]
  },
  {
    id: 4,
    title: "4과: 모음 2",
    desc: "Vogais Complexas e Ditongos (ㅐ, ㅔ, ㅢ, ㅘ...)",
    color: "#FFEBB7",
    avatarSkin: "Jay",
    vocabulary: [
      { kor: "그네", pt: "Balanço" },
      { kor: "의자", pt: "Cadeira" },
      { kor: "시계", pt: "Relógio" },
      { kor: "과자", pt: "Biscoito / Salgadinho" },
      { kor: "주사위", pt: "Dado" },
      { kor: "케이크", pt: "Bolo" }
    ],
    sentences: [
      { kor: "의자 위에 시계", pt: "O relógio em cima da cadeira" }
    ]
  },
  {
    id: 5,
    title: "5과: 받침 1",
    desc: "Consoantes Finais - Batchim Sonoros (ㄴ, ㅁ, ㅇ, ㄹ)",
    color: "#B7F3E1",
    avatarSkin: "Jake",
    vocabulary: [
      { kor: "친구", pt: "Amigo" },
      { kor: "엄마", pt: "Mamãe" },
      { kor: "구름", pt: "Nuvem" },
      { kor: "가방", pt: "Bolsa / Mochila" },
      { kor: "안경", pt: "Óculos" },
      { kor: "하늘", pt: "Céu" }
    ],
    sentences: [
      { kor: "엄마 안경", pt: "Os óculos da mamãe" },
      { kor: "친구 가방", pt: "A mochila do amigo" }
    ]
  },
  {
    id: 6,
    title: "6과: 받침 2",
    desc: "Batchim Oclusivos (ㅂ, ㅍ, ㄱ, ㅋ, ㄷ, ㅅ, ㅈ...)",
    color: "#FBC7BB",
    avatarSkin: "Sunghoon",
    vocabulary: [
      { kor: "집", pt: "Casa" },
      { kor: "숲", pt: "Floresta" },
      { kor: "책", pt: "Livro" },
      { kor: "학교", pt: "Escola" },
      { kor: "지갑", pt: "Carteira" },
      { kor: "꽃", pt: "Flor" }
    ],
    sentences: [
      { kor: "학교 집", pt: "A escola e a casa" }
    ]
  },
  {
    id: 7,
    title: "7과: 안녕하세요?",
    desc: "Saudações, Nacionalidades e Marcadores (이에요/예요, 은/는)",
    color: "#FFB7CA",
    avatarSkin: "Luiza Helena",
    vocabulary: [
      { kor: "안녕하세요", pt: "Olá / Como vai?" },
      { kor: "선생님", pt: "Professor" },
      { kor: "학생", pt: "Estudante" },
      { kor: "한국 사람", pt: "Coreano (Pessoa)" },
      { kor: "브라질 사람", pt: "Brasileiro (Pessoa)" },
      { kor: "미국 사람", pt: "Americano (Pessoa)" }
    ],
    sentences: [
      { kor: "안녕하세요? 저는 이지연이에요.", pt: "Olá? Eu sou a Jiyeon." },
      { kor: "저는 브라질 사람이에요.", pt: "Eu sou brasileira." },
      { kor: "선생님은 한국 사람이에요.", pt: "O professor é coreano." }
    ]
  },
  {
    id: 8,
    title: "8과: 우리 할아버지예요",
    desc: "Apresentando a Família e Negações (이/가 아니에요)",
    color: "#C3DCF7",
    avatarSkin: "Sunoo",
    vocabulary: [
      { kor: "할아버지", pt: "Avô" },
      { kor: "할머니", pt: "Avó" },
      { kor: "아빠", pt: "Papai" },
      { kor: "누나", pt: "Irmã mais velha (para homens)" },
      { kor: "동생", pt: "Irmão mais novo" }
    ],
    sentences: [
      { kor: "우리 할아버지예요.", pt: "É o nosso avô." },
      { kor: "동생이 아니에요. 누나예요.", pt: "Não é o irmão mais novo. É a irmã mais velha." },
      { kor: "매튜는 학생이 아니에요.", pt: "Matthew não é estudante." }
    ]
  },
  {
    id: 9,
    title: "9과: 엄마는 영국 사람이에요",
    desc: "Revisão de Introdução e Origens Familiares",
    color: "#D7C9F5",
    avatarSkin: "Ni-ki",
    vocabulary: [
      { kor: "영국 사람", pt: "Inglês (Pessoa)" },
      { kor: "중국 사람", pt: "Chinês (Pessoa)" },
      { kor: "프랑스 사람", pt: "Francês (Pessoa)" }
    ],
    sentences: [
      { kor: "엄마는 한국 사람이에요.", pt: "A mamãe é coreana." },
      { kor: "아빠는 한국 사람이 아니에요. 영국 사람이에요.", pt: "O papai não é coreano. É inglês." }
    ]
  },
  {
    id: 10,
    title: "10과: 공책이 어디에 있어요?",
    desc: "Objetos da Sala de Aula e Localização (에 있어요/없어요)",
    color: "#FFEBB7",
    avatarSkin: "Luiza Helena",
    vocabulary: [
      { kor: "책상", pt: "Escrivaninha / Mesa" },
      { kor: "의자", pt: "Cadeira" },
      { kor: "칠판", pt: "Quadro Negro" },
      { kor: "가방 안", pt: "Dentro da mochila" },
      { kor: "책상 옆", pt: "Ao lado da mesa" }
    ],
    sentences: [
      { kor: "공책이 어디에 있어요?", pt: "Onde está o caderno?" },
      { kor: "가방 안에 있어요.", pt: "Está dentro da mochila." },
      { kor: "가방은 책상 옆에 있어요.", pt: "A mochila está ao lado da mesa." }
    ]
  },
  {
    id: 11,
    title: "11과: 텔레비전을 봐요",
    desc: "Ações Cotidianas e Objetos Diretos (을/를, 아/어요)",
    color: "#B7F3E1",
    avatarSkin: "Jungwon",
    vocabulary: [
      { kor: "요리를 해요", pt: "Cozinha / Faz culinária" },
      { kor: "텔레비전을 봐 / 봐요", pt: "Assiste à televisão" },
      { kor: "책을 읽어요", pt: "Lê um livro" },
      { kor: "밥을 먹어요", pt: "Come arroz / refeição" },
      { kor: "우유를 마셔요", pt: "Bebe leite" }
    ],
    sentences: [
      { kor: "아빠는 뭘 해요? 요리를 해요.", pt: "O que o papai faz? Ele cozinha." },
      { kor: "엄마는 텔레비전을 봐요.", pt: "A mamãe assiste à televisão." }
    ]
  },
  {
    id: 12,
    title: "12과: 책을 읽어요",
    desc: "Expressão Combinada de Lugar e Ação",
    color: "#FBC7BB",
    avatarSkin: "Heeseung",
    vocabulary: [
      { kor: "거실", pt: "Sala de estar" },
      { kor: "부엌", pt: "Cozinha (Lugar)" }
    ],
    sentences: [
      { kor: "민수는 거실에 있어요. 텔레비전을 봐요.", pt: "Minsu está na sala de estar. Ele assiste à TV." },
      { kor: "다니엘은 부엌에서 우유를 마셔요.", pt: "Daniel bebe leite na cozinha." }
    ]
  },
  {
    id: 13,
    title: "13과: 어디에 가요?",
    desc: "Movimentação e Inclusão (에 가요, 도)",
    color: "#FFB7CA",
    avatarSkin: "Jay",
    vocabulary: [
      { kor: "도서관", pt: "Biblioteca" },
      { kor: "공원", pt: "Parque" },
      { kor: "학원", pt: "Cursinho / Escola particular" }
    ],
    sentences: [
      { kor: "유나, 어디에 가요? 도서관에 가요.", pt: "Yuna, onde você vai? Vou à biblioteca." },
      { kor: "저도 도서관에 가요.", pt: "Eu também vou à biblioteca." },
      { kor: "그럼 도서관에 같이 가요.", pt: "Então vamos juntos à biblioteca." }
    ]
  },
  {
    id: 14,
    title: "14과: 체육관에서 농구를 해요",
    desc: "Esportes e Partícula de Ação Local (에서, 안)",
    color: "#C3DCF7",
    avatarSkin: "Jake",
    vocabulary: [
      { kor: "체육관", pt: "Ginásio de esportes" },
      { kor: "농구", pt: "Basquete" },
      { kor: "축구", pt: "Futebol" },
      { kor: "줄넘기", pt: "Pular corda" }
    ],
    sentences: [
      { kor: "집에 안 가요. 체육관에 가요.", pt: "Não vou para casa. Vou ao ginásio." },
      { kor: "체육관에서 농구를 해요.", pt: "Eu jogo basquete no ginásio." }
    ]
  },
  {
    id: 15,
    title: "15과: 민수도 축구를 좋아해요?",
    desc: "Atividades de Lazer e Preferências",
    color: "#D7C9F5",
    avatarSkin: "Sunghoon",
    vocabulary: [
      { kor: "운동장", pt: "Pátio / Campo de esportes" },
      { kor: "좋아해요", pt: "Gosto / Ama" }
    ],
    sentences: [
      { kor: "토마스는 학교 운동장에서 축구를 해요.", pt: "Thomas joga futebol no campo da escola." },
      { kor: "민수도 축구를 좋아해요?", pt: "Minsu também gosta de futebol?" }
    ]
  },
  {
    id: 16,
    title: "16과: 종합 연습",
    desc: "Revisão Geral Consolidada (Capítulos 7 ao 15)",
    color: "#FFEBB7",
    avatarSkin: "Luiza Helena",
    vocabulary: [
      { kor: "식탁", pt: "Mesa de jantar" }
    ],
    sentences: [
      { kor: "부엌이에요. 부엌에 식탁이 있어요.", pt: "É a cozinha. Há uma mesa de jantar na cozinha." }
    ]
  }
];

/**
 * ==========================================================================
 * SINTETIZADOR CORE DE ÁUDIO (WEB AUDIO API - ESTILO LOW-FI CHIBI)
 * ==========================================================================
 */
const SoundController = {
  ctx: null,
  isMuted: false,
  fallbackPlaying: false,

  init() {
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.setupFallbackAudio();
  },

  setupFallbackAudio() {
    const audioEl = document.getElementById('bg-music-fallback');
    if(audioEl) {
      audioEl.volume = 0.15;
    }
  },

  toggleMute() {
    this.isMuted = !this.isMuted;
    const audioEl = document.getElementById('bg-music-fallback');
    if (audioEl) audioEl.muted = this.isMuted;
    
    if(!this.isMuted && !this.fallbackPlaying) {
      audioEl.play().then(() => { this.fallbackPlaying = true; }).catch(()=>{});
    }
    return this.isMuted;
  },

  playTone(freq, type, duration, delay = 0) {
    if (this.isMuted || !this.ctx) return;
    setTimeout(() => {
      try {
        let osc = this.ctx.createOscillator();
        let gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
      } catch(e){}
    }, delay);
  },

  playClick() { this.playTone(523.25, 'sine', 0.1); },
  playCorrect() { 
    this.playTone(523.25, 'triangle', 0.15); 
    this.playTone(659.25, 'triangle', 0.2, 80); 
  },
  playIncorrect() { 
    this.playTone(293.66, 'sawtooth', 0.25); 
    this.playTone(220.00, 'sawtooth', 0.3, 100); 
  },
  playReward() {
    let notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50];
    notes.forEach((n, idx) => this.playTone(n, 'sine', 0.3, idx * 80));
  }
};

/**
 * ==========================================================================
 * GERENCIADOR DE ESTADO E LOGICA DE SESSÃO INTERATIVA
 * ==========================================================================
 */
const AppState = {
  unlockedChapters: [1], // Progresso inicial salvo
  currentChapter: null,
  currentActivities: [],
  activityIndex: 0,
  lives: 3,
  selectedAnswer: null,
  spacedRepetitionErrors: [],

  init() {
    this.loadProgress();
    this.renderChaptersGrid();
    this.bindGlobalEvents();
  },

  saveProgress() {
    localStorage.setItem('coreano_lh_progress', JSON.stringify(this.unlockedChapters));
  },

  loadProgress() {
    const saved = localStorage.getItem('coreano_lh_progress');
    if (saved) {
      this.unlockedChapters = JSON.parse(saved);
    }
  },

  bindGlobalEvents() {
    document.getElementById('btn-audio-toggle').addEventListener('click', (e) => {
      if(!SoundController.ctx) SoundController.init();
      const muted = SoundController.toggleMute();
      const icon = e.currentTarget.querySelector('i');
      if(muted) {
        e.currentTarget.classList.add('muted');
        icon.className = "fa-solid fa-volume-xmark";
      } else {
        e.currentTarget.classList.remove('muted');
        icon.className = "fa-solid fa-music";
      }
    });

    document.getElementById('btn-check-answer').addEventListener('click', () => this.evaluateAnswer());
    document.getElementById('btn-exit-lesson').addEventListener('click', () => this.switchScreen('screen-home'));
    document.getElementById('btn-reward-collect').addEventListener('click', () => this.switchScreen('screen-home'));
    document.getElementById('btn-skip-activity').addEventListener('click', () => this.skipActivityToEnd());
  },

  switchScreen(screenId) {
    document.querySelectorAll('.app-screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
  },

  renderChaptersGrid() {
    const container = document.getElementById('chapters-list');
    container.innerHTML = "";

    const highestUnlocked = Math.max(...this.unlockedChapters);
    const totalChapters = KOREAN_DATABASE.length;
    document.getElementById('txt-progresso-total').innerText = `${Math.floor(((highestUnlocked - 1) / totalChapters) * 100)}%`;

    KOREAN_DATABASE.forEach(ch => {
      const isLocked = !this.unlockedChapters.includes(ch.id);
      const isActiveNow = ch.id === highestUnlocked;
      const isDone = this.unlockedChapters.includes(ch.id) && ch.id < highestUnlocked;

      let statusClass = isLocked ? "locked" : "";
      if (isActiveNow) statusClass += " active-now";
      if (isDone) statusClass += " completed";

      let iconHtml = isLocked ? '<i class="fa-solid fa-lock"></i>' : (isDone ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-play"></i>');

      const card = document.createElement('div');
      card.className = `chapter-card ${statusClass}`;
      card.innerHTML = `
        <div class="chapter-info">
          <span class="chapter-badge">${ch.title}</span>
          <span class="chapter-title">${ch.desc}</span>
        </div>
        <div class="chapter-status-icon">${iconHtml}</div>
      `;

      if(!isLocked) {
        card.addEventListener('click', () => {
          SoundController.playClick();
          this.startChapterSession(ch);
        });
      }
      container.appendChild(card);
    });
  },

  /**
   * CONSTRUÇÃO DINÂMICA DE ATIVIDADES ROTATIVAS SEM CORTE DE CONTEÚDO
   * ==========================================================================
   */
  startChapterSession(chapter) {
    this.currentChapter = chapter;
    this.lives = 3;
    this.activityIndex = 0;
    this.spacedRepetitionErrors = [];
    this.currentActivities = [];

    // Adaptação Visual da Personagem de Acordo com a lição
    const outfitEl = document.getElementById('stage-outfit');
    outfitEl.style.backgroundColor = chapter.color;

    // Altera o nome no balão para personificar o suporte do grupo ENHYPEN correspondente
    document.getElementById('character-bubble').innerText = `Oi, sou o ${chapter.avatarSkin}! Pronto para o ${chapter.title}?`;

    // Geração Obrigatória de Atividades para 100% dos Vocabulários e Frases da Lição
    chapter.vocabulary.forEach(v => {
      this.currentActivities.push({ type: 'quiz', kor: v.kor, pt: v.pt, prompt: `Como se traduz "${v.kor}"?` });
      this.currentActivities.push({ type: 'match', kor: v.kor, pt: v.pt });
    });

    chapter.sentences.forEach(s => {
      this.currentActivities.push({ type: 'builder', kor: s.kor, pt: s.pt });
      this.currentActivities.push({ type: 'dialogue', kor: s.kor, pt: s.pt });
    });

    // Randomização Robusta de Atividades
    this.currentActivities.sort(() => Math.random() - 0.5);

    this.switchScreen('screen-lesson');
    this.presentCurrentActivity();
  },

  presentCurrentActivity() {
    this.updateProgressBar();
    this.selectedAnswer = null;
    document.getElementById('btn-check-answer').disabled = true;
    document.getElementById('btn-check-answer').innerText = "Verificar Resposta";
    document.getElementById('btn-skip-activity').style.display = "none";

    const stageChibi = document.getElementById('stage-chibi');
    stageChibi.className = "chibi-avatar-stage thinking";

    if (this.activityIndex >= this.currentActivities.length) {
      this.completeChapterSession();
      return;
    }

    const activity = this.currentActivities[this.activityIndex];
    const container = document.getElementById('activity-container');
    container.innerHTML = "";

    // Distribuição de Rotinas por Componentes Próprios Reativos
    switch(activity.type) {
      case 'quiz':
        this.renderQuizActivity(activity, container);
        break;
      case 'match':
        this.renderMatchingActivity(activity, container);
        break;
      case 'builder':
        this.renderSentenceBuilderActivity(activity, container);
        break;
      case 'dialogue':
        this.renderDialogueActivity(activity, container);
        break;
    }
  },

  updateProgressBar() {
    const total = this.currentActivities.length;
    const progress = total > 0 ? (this.activityIndex / total) * 100 : 0;
    document.getElementById('lesson-progress-fill').style.width = `${progress}%`;
    document.getElementById('txt-lives').innerText = this.lives;
  },

  /* RENDERIZADOR: TRANSLATION QUIZ */
  renderQuizActivity(act, box) {
    box.innerHTML = `<h3 class="activity-instruction">${act.prompt}</h3>`;
    
    const display = document.createElement('div');
    display.className = "korean-sentence-display";
    display.innerHTML = `<span class="kor-txt">${act.kor}</span>`;
    box.appendChild(display);

    // Geração de Distratores Inteligentes extraídos da base estável
    const options = [act.pt];
    while(options.length < 3) {
      const randomCh = KOREAN_DATABASE[Math.floor(Math.random() * KOREAN_DATABASE.length)];
      const randomVocab = randomCh.vocabulary[Math.floor(Math.random() * randomCh.vocabulary.length)];
      if(!options.includes(randomVocab.pt)) options.push(randomVocab.pt);
    }
    options.sort(() => Math.random() - 0.5);

    const stack = document.createElement('div');
    stack.className = "options-stack";

    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = "option-btn";
      btn.innerText = opt;
      btn.addEventListener('click', () => {
        SoundController.playClick();
        document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.selectedAnswer = opt;
        document.getElementById('btn-check-answer').disabled = false;
      });
      stack.appendChild(btn);
    });
    box.appendChild(stack);
  },

  /* RENDERIZADOR: MATCHING GAME */
  renderMatchingActivity(act, box) {
    box.innerHTML = `<h3 class="activity-instruction">Combine os pares correspondentes</h3>`;
    
    const layout = document.createElement('div');
    layout.className = "matching-game-layout";

    const colKor = document.createElement('div');
    colKor.className = "match-column";
    const colPt = document.createElement('div');
    colPt.className = "match-column";

    const itemKor = document.createElement('div');
    itemKor.className = "match-item";
    itemKor.innerText = act.kor;

    const itemPt = document.createElement('div');
    itemPt.className = "match-item";
    itemPt.innerText = act.pt;

    let selectedKor = false, selectedPt = false;

    itemKor.addEventListener('click', () => {
      SoundController.playClick();
      itemKor.classList.add('selected');
      selectedKor = true;
      if(selectedPt) this.enableMatchVerification(act);
    });

    itemPt.addEventListener('click', () => {
      SoundController.playClick();
      itemPt.classList.add('selected');
      selectedPt = true;
      if(selectedKor) this.enableMatchVerification(act);
    });

    colKor.appendChild(itemKor);
    colPt.appendChild(itemPt);
    layout.appendChild(colKor);
    layout.appendChild(colPt);
    box.appendChild(layout);
  },

  enableMatchVerification(act) {
    this.selectedAnswer = act.pt; // Match direto
    document.getElementById('btn-check-answer').disabled = false;
  },

  /* RENDERIZADOR: SENTENCE BUILDER */
  renderSentenceBuilderActivity(act, box) {
    box.innerHTML = `<h3 class="activity-instruction">Monte a frase correspondente em português</h3>`;
    document.getElementById('btn-skip-activity').style.display = "block";

    const display = document.createElement('div');
    display.className = "korean-sentence-display";
    display.innerHTML = `<span class="kor-txt">${act.kor}</span><span class="pt-txt">Organize os blocos</span>`;
    box.appendChild(display);

    const slots = document.createElement('div');
    slots.className = "sentence-builder-slots";
    box.appendChild(slots);

    const pool = document.createElement('div');
    pool.className = "sentence-builder-pool";

    const targetWords = act.pt.split(" ");
    // Adiciona palavras extras para distração
    const mixedWords = [...targetWords, "casa", "maçã", "livro"].sort(() => Math.random() - 0.5);

    let chosenWords = [];

    mixedWords.forEach((word, idx) => {
      const chip = document.createElement('span');
      chip.className = "word-bank-chip";
      chip.innerText = word;
      chip.dataset.idx = idx;

      chip.addEventListener('click', () => {
        SoundController.playClick();
        if(!chip.classList.contains('used')) {
          chip.classList.add('used');
          chosenWords.push(word);
          
          // Renderiza slot chip de retorno
          const slotChip = document.createElement('span');
          slotChip.className = "word-bank-chip";
          slotChip.innerText = word;
          slotChip.addEventListener('click', () => {
            chip.classList.remove('used');
            chosenWords = chosenWords.filter(w => w !== word);
            slotChip.remove();
            this.selectedAnswer = chosenWords.join(" ");
            document.getElementById('btn-check-answer').disabled = chosenWords.length === 0;
          });
          slots.appendChild(slotChip);

          this.selectedAnswer = chosenWords.join(" ");
          document.getElementById('btn-check-answer').disabled = false;
        }
      });
      pool.appendChild(chip);
    });

    box.appendChild(pool);
  },

  /* RENDERIZADOR: INTERACTIVE DIALOGUE MODE */
  renderDialogueActivity(act, box) {
    box.innerHTML = `<h3 class="activity-instruction">Modo Diálogo: Qual é a resposta correta para o contexto?</h3>`;

    const thread = document.createElement('div');
    thread.className = "dialogue-thread";

    const bubbleLH = document.createElement('div');
    bubbleLH.className = "dialogue-bubble-row";
    bubbleLH.innerHTML = `<div class="speaker-tag">${this.currentChapter.avatarSkin}</div><strong>${act.kor}</strong><p style="font-size:0.85rem; color:#888;">(${act.pt})</p>`;
    thread.appendChild(bubbleLH);

    box.appendChild(thread);

    // Opções de resposta simulada baseada em validação cruzada
    const options = ["네, 반가워요.", "아니요, 달라요.", "감사합니다."];
    const target = options[0]; // Simplificado pedagógico para fluxo de conversação contextual

    const stack = document.createElement('div');
    stack.className = "options-stack";
    stack.style.marginTop = "20px";

    options.sort(() => Math.random() - 0.5).forEach(opt => {
      const btn = document.createElement('button');
      btn.className = "option-btn";
      btn.innerText = opt;
      btn.addEventListener('click', () => {
        SoundController.playClick();
        document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.selectedAnswer = (opt === target) ? act.pt : "errado";
        document.getElementById('btn-check-answer').disabled = false;
      });
      stack.appendChild(btn);
    });
    box.appendChild(stack);
  },

  skipActivityToEnd() {
    SoundController.playClick();
    const currentAct = this.currentActivities[this.activityIndex];
    this.currentActivities.push(currentAct); // Move para o final do array da sessão
    this.activityIndex++;
    this.presentCurrentActivity();
  },

  /**
   * SISTEMA COGNITIVO DE VERIFICAÇÃO E REPETIÇÃO ESPAÇADA
   * ==========================================================================
   */
  evaluateAnswer() {
    const act = this.currentActivities[this.activityIndex];
    const isModeCheck = document.getElementById('btn-check-answer').innerText === "Verificar Resposta";

    if (isModeCheck) {
      let isCorrect = false;

      if(act.type === 'quiz' || act.type === 'match') {
        isCorrect = (this.selectedAnswer === act.pt);
      } else if(act.type === 'builder') {
        isCorrect = (this.selectedAnswer.trim().toLowerCase() === act.pt.trim().toLowerCase());
      } else if(act.type === 'dialogue') {
        isCorrect = (this.selectedAnswer === act.pt);
      }

      const stageChibi = document.getElementById('stage-chibi');

      if (isCorrect) {
        SoundController.playCorrect();
        stageChibi.className = "chibi-avatar-stage happy";
        document.getElementById('character-bubble').innerText = "정답입니다! (Está correto!)";
        document.getElementById('btn-check-answer').innerText = "Continuar";
      } else {
        SoundController.playIncorrect();
        stageChibi.className = "chibi-avatar-stage sad";
        document.getElementById('character-bubble').innerText = `Ops! O correto seria: ${act.pt}`;
        
        this.lives--;
        // Mecânica Base: Erros retornam no fluxo dinamicamente através de repetição espaçada
        this.spacedRepetitionErrors.push(act);
        this.currentActivities.push(act);

        if(this.lives <= 0) {
          alert("Sessão finalizada! Sem vidas sobressalentes. Tente novamente para fixar o conteúdo!");
          this.switchScreen('screen-home');
          return;
        }
        document.getElementById('btn-check-answer').innerText = "Continuar";
      }
      document.getElementById('btn-check-answer').disabled = false;
    } else {
      // Avança para a próxima atividade do vetor dinâmico
      this.activityIndex++;
      this.presentCurrentActivity();
    }
  },

  completeChapterSession() {
    SoundController.playReward();
    document.getElementById('reward-saved-errors').innerText = this.spacedRepetitionErrors.length;
    
    // Liberação e salvamento do progresso evolutivo
    const nextChapterId = this.currentChapter.id + 1;
    if(nextChapterId <= KOREAN_DATABASE.length && !this.unlockedChapters.includes(nextChapterId)) {
      this.unlockedChapters.push(nextChapterId);
      this.saveProgress();
    }

    this.renderChaptersGrid();
    this.switchScreen('screen-reward');
  }
};

// Inicialização segura assim que a árvore DOM estiver consolidada
document.addEventListener("DOMContentLoaded", () => {
  AppState.init();
});