const THEME_META = {
  estructura: { label: 'Estructura i mides', emoji: '🦴' },
  salut: { label: 'Salut i força', emoji: '💪' },
  creixement: { label: 'Creixement i vida', emoji: '🌱' },
  sorprenents: { label: 'Dades sorprenents', emoji: '✨' }
};

const FACTS = [
  {
    id: 1,
    theme: 'estructura',
    image: 'images/fact-01.jpg',
    alt: "Il·lustració d'un esquelet humà adult somrient que mostra tots els ossos junts",
    text: "El cos d'una persona adulta té 206 ossos en total. Tots junts formen l'esquelet!",
    tip: "L'esquelet ens sosté, ens ajuda a moure'ns i protegeix els òrgans més delicats del cos."
  },
  {
    id: 2,
    theme: 'creixement',
    image: 'images/fact-02.jpg',
    alt: "Il·lustració d'un nadó somrient amb ossos petits que s'ajunten en créixer",
    text: "Quan naixem tenim uns 300 ossos. A mesura que creixem, molts d'ells s'ajunten i es converteixen en un de sol.",
    tip: "Per això l'esquelet d'un nadó és molt més flexible que el d'un adult!"
  },
  {
    id: 3,
    theme: 'estructura',
    image: 'images/fact-03.svg',
    alt: "Il·lustració del fèmur destacat dins d'una cama humana",
    text: "L'os més llarg i fort del cos és el fèmur, que es troba a la cuixa.",
    tip: "El fèmur suporta gairebé tot el pes del cos cada vegada que camines, corres o saltes."
  },
  {
    id: 4,
    theme: 'estructura',
    image: 'images/fact-04.svg',
    alt: "Il·lustració de l'os estrep dins de l'orella comparat amb un gra d'arròs",
    text: "L'os més petit del cos es diu estrep i és dins l'orella. Fa la mida d'un gra d'arròs!",
    tip: "Sense aquest os diminut no podríem sentir els sons amb claredat."
  },
  {
    id: 5,
    theme: 'estructura',
    image: 'images/fact-05.jpg',
    alt: "Il·lustració de dues mans obertes deixant veure els seus 54 ossos",
    text: "Entre les dues mans tenim 54 ossos.",
    tip: "Gràcies a tants ossets petits podem escriure, dibuixar, cordar-nos les sabates i tocar instruments!"
  },
  {
    id: 6,
    theme: 'estructura',
    image: 'images/fact-06.jpg',
    alt: "Il·lustració de dos peus deixant veure els seus 52 ossos",
    text: "Entre els dos peus tenim 52 ossos.",
    tip: "Entre les mans i els peus hi ha més de la meitat de tots els ossos del cos humà: 106 en total!"
  },
  {
    id: 7,
    theme: 'sorprenents',
    image: 'images/fact-07.svg',
    alt: "Il·lustració d'una girafa i un infant mostrant les 7 vèrtebres del coll",
    text: "Una girafa i tu teniu exactament el mateix nombre d'ossos al coll: 7 vèrtebres. Les de la girafa només són molt més llargues!",
    tip: "Gairebé tots els mamífers del planeta tenen exactament 7 vèrtebres cervicals."
  },
  {
    id: 8,
    theme: 'creixement',
    image: 'images/fact-08.jpg',
    alt: "Il·lustració d'un os viu amb vasos sanguinis a l'interior",
    text: "Els ossos són vius! Encara que semblin durs i secs, tenen vasos sanguinis, creixen i es poden reparar sols si es trenquen.",
    tip: "Dins del teu cos, els ossos no paren mai de treballar i canviar."
  },
  {
    id: 9,
    theme: 'creixement',
    image: 'images/fact-09.svg',
    alt: "Il·lustració del tall d'un os mostrant la medul·la òssia creant glòbuls vermells",
    text: "A dins dels ossos més grans hi ha una part tova anomenada medul·la òssia, que és la fàbrica encarregada de produir la sang del cos.",
    tip: "Cada segon, aquesta fàbrica natural fabrica milions de cèl·lules noves per a la sang."
  },
  {
    id: 10,
    theme: 'salut',
    image: 'images/fact-10.svg',
    alt: "Il·lustració d'un os resistent comparat amb formigó i acer",
    text: "Els ossos són sorprenentment resistents: un os humà pot ser més fort que el formigó i gairebé tant com l'acer.",
    tip: "I al mateix temps són molt més lleugers, cosa que ens permet moure'ns fàcilment!"
  },
  {
    id: 11,
    theme: 'salut',
    image: 'images/fact-11.svg',
    alt: "Il·lustració d'aliments rics en calci: llet, iogurt, formatge, ametlles i bròquil",
    text: "El calci és l'aliment preferit dels ossos. El pots trobar a la llet, el iogurt, el formatge, les ametlles i el bròquil.",
    tip: "Afegeix algun aliment ric en calci a cada dia perquè els ossos creixin ben forts."
  },
  {
    id: 12,
    theme: 'salut',
    image: 'images/fact-12.jpg',
    alt: "Il·lustració del sol brillant sobre un os feliç representant la vitamina D",
    text: "Prendre el sol amb moderació ajuda els ossos, perquè la vitamina D permet que el cos aprofiti millor el calci.",
    tip: "Una passejada curta a l'aire lliure (i sempre amb protecció solar quan toca!) és genial per als ossos."
  },
  {
    id: 13,
    theme: 'estructura',
    image: 'images/fact-13.svg',
    alt: "Il·lustració d'un crani format per 22 peces protegint el cervell com un casc",
    text: "El crani funciona com un casc natural que protegeix el cervell. No és una sola peça, sinó 22 ossos units molt fort.",
    tip: "Aquestes unions s'anomenen sutures i encaixen com un trencaclosques perfecte."
  },
  {
    id: 14,
    theme: 'estructura',
    image: 'images/fact-14.svg',
    alt: "Il·lustració de les costelles protegint el cor i els pulmons com una gàbia",
    text: "Les costelles formen una mena de gàbia protectora que guarda el cor i els pulmons ben segurs de cops.",
    tip: "També es mouen suaument cada vegada que inspiren i expiren els pulmons!"
  },
  {
    id: 15,
    theme: 'estructura',
    image: 'images/fact-15.svg',
    alt: "Il·lustració d'una columna vertebral flexible formada per 33 vèrtebres",
    text: "La columna vertebral no és un os llarg i rígid, sinó una pila de 33 ossos petits (vèrtebres) que ens permeten ajupir-nos i girar.",
    tip: "Entre les vèrtebres hi ha coixinets elàstics que absorbeixen els petits cops quan caminem."
  },
  {
    id: 16,
    theme: 'sorprenents',
    image: 'images/fact-16.jpg',
    alt: "Il·lustració comparant l'alçada al matí i a la nit amb un metre",
    text: "Cada matí, quan t'aixeques del llit, ets entre 1 i 2 centímetres més alt que a la nit! Això passa perquè mentre dorms, la columna s'estira i descansa del pes del cos.",
    tip: "Prova de mesurar-te just en llevar-te i abans d'anar a dormir per comprovar-ho!"
  },
  {
    id: 17,
    theme: 'sorprenents',
    image: 'images/fact-17.svg',
    alt: "Il·lustració d'una dent blanca i un os comparats costat per costat",
    text: "Les dents no són ossos! Encara que també són blanques i dures, estan fetes d'un material diferent i no es poden curar soles si es trenquen.",
    tip: "Per això és tan important raspallar-se bé les dents cada dia!"
  },
  {
    id: 18,
    theme: 'sorprenents',
    image: 'images/fact-18.svg',
    alt: "Il·lustració de l'os hioide en forma de U flotant al coll subjectat per músculs",
    text: "Al coll tenim un os molt curiós anomenat hioide. És l'únic os de tot el cos humà que no està unit a cap altre os; només se subjecta amb músculs i lligaments.",
    tip: "L'hioide ens ajuda a empassar el menjar i a parlar."
  },
  {
    id: 19,
    theme: 'creixement',
    image: 'images/fact-19.svg',
    alt: "Il·lustració d'un os envoltat d'un cicle de renovació de cèl·lules",
    text: "L'esquelet es renova constantment. A poc a poc va canviant cèl·lules velles per noves i, cada 10 anys, tens un esquelet gairebé nou!",
    tip: "És una mica com reparar una casa peça a peça mentre hi vius a dins."
  },
  {
    id: 20,
    theme: 'sorprenents',
    image: 'images/fact-20.svg',
    alt: "Il·lustració del genoll mostrant la ròtula protegint l'articulació",
    text: "La ròtula (l'os rodó del genoll) només serveix per protegir l'articulació i ajudar que la cama es mogui bé. Quan neixes, encara no està formada del tot!",
    tip: "Al principi és feta de cartílag tou i es va endurint a mesura que creixes."
  },
  {
    id: 21,
    theme: 'salut',
    image: 'images/fact-21.svg',
    alt: "Il·lustració d'infants corrent, saltant i ballant alegrement",
    text: "Fer esport com córrer, saltar o ballar fa que els ossos treballin i es tornin més durs i forts.",
    tip: "Com més et mous, més forts i resistents es fan els teus ossos!"
  },
  {
    id: 22,
    theme: 'creixement',
    image: 'images/fact-22.svg',
    alt: "Il·lustració d'un braç amb un guix decorat i un calendari de curació",
    text: "Si et trenques un os, no es cura d'un dia per l'altre. Normalment triga entre 6 i 8 setmanes a recuperar-se del tot, tot i que en nens i nenes sol curar-se una mica més ràpid que en els adults!",
    tip: "El guix manté l'os quiet i ben alineat perquè el cos pugui soldar-lo de nou."
  },
  {
    id: 23,
    theme: 'creixement',
    image: 'images/fact-23.svg',
    alt: "Il·lustració d'un infant mesurant-se amb una regleta de creixement sota el sol",
    text: "Un infant en edat escolar creix una mitjana d'entre 5 i 6 centímetres cada any. I quan arriba l'estiu, o durant l'estirada de la pubertat, encara es pot créixer més ràpid!",
    tip: "Dormir bé, menjar variat i jugar a l'aire lliure són grans aliats del creixement."
  },
  {
    id: 24,
    theme: 'estructura',
    image: 'images/fact-24.svg',
    alt: "Il·lustració frontal dels 12 parells de costelles protegint el cor i els pulmons",
    text: "Tenim 12 parells de costelles que protegeixen el cor i els pulmons.",
    tip: "En total són 24 costelles, 12 a cada banda del pit, formant un escut perfecte!"
  }
];

const QUIZ_QUESTIONS = [
  {
    factId: 1,
    question: "Quants ossos té el cos d'una persona adulta?",
    options: ["106 ossos", "206 ossos", "300 ossos", "54 ossos"],
    answer: 1,
    explain: "Un adult té 206 ossos en total, mentre que en néixer en tenim uns 300!"
  },
  {
    factId: 4,
    question: "Com es diu l'os més petit del cos humà?",
    options: ["Fèmur", "Hioide", "Estrep", "Ròtula"],
    answer: 2,
    explain: "L'estrep és dins l'orella i fa la mida d'un gra d'arròs."
  },
  {
    factId: 7,
    question: "Quantes vèrtebres al coll tenim tant les persones com les girafes?",
    options: ["3 vèrtebres", "7 vèrtebres", "12 vèrtebres", "33 vèrtebres"],
    answer: 1,
    explain: "Tots dos tenim exactament 7 vèrtebres al coll; les de la girafa només són molt més llargues."
  },
  {
    factId: 5,
    question: "Quants ossos tenim entre les dues mans?",
    options: ["20 ossos", "33 ossos", "52 ossos", "54 ossos"],
    answer: 3,
    explain: "Entre les dues mans tenim 54 ossos (i 52 entre els dos peus!)."
  },
  {
    factId: 17,
    question: "Quin d'aquests elements del cos NO és un os?",
    options: ["La ròtula", "Les dents", "Les costelles", "El fèmur"],
    answer: 1,
    explain: "Les dents són dures i blanques, però estan fetes d'un material diferent i no es curen soles."
  },
  {
    factId: 18,
    question: "Quin os del coll no està unit a cap altre os?",
    options: ["L'hioide", "El crani", "L'estrep", "La clavícula"],
    answer: 0,
    explain: "L'hioide només se subjecta amb músculs i lligaments."
  },
  {
    factId: 16,
    question: "Quan som entre 1 i 2 centímetres més alts?",
    options: ["A la nit", "Al matí en llevar-nos", "Després de córrer", "Després de dinar"],
    answer: 1,
    explain: "Mentre dormim, la columna descansa del pes del cos i s'estira lleugerament."
  },
  {
    factId: 24,
    question: "Quants parells de costelles protegeixen el cor i els pulmons?",
    options: ["6 parells", "10 parells", "12 parells", "22 parells"],
    answer: 2,
    explain: "Tenim 12 parells de costelles (24 en total) formant una gàbia protectora."
  }
];

const STORAGE_KEY = 'curiositats-del-cos-discovered-v1';

let state = {
  filter: 'tot',
  search: '',
  discovered: loadDiscovered(),
  modalFactId: null,
  quizIndex: 0,
  quizScore: 0,
  quizAnswered: false,
  quizFinished: false
};

const factsGrid = document.getElementById('factsGrid');
const emptyState = document.getElementById('emptyState');
const filterBar = document.getElementById('filterBar');
const searchInput = document.getElementById('searchInput');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');
const progressCount = document.getElementById('progressCount');
const progressMessage = document.getElementById('progressMessage');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const resetProgressBtn = document.getElementById('resetProgressBtn');
const openRandomBtn = document.getElementById('openRandomBtn');

const factModal = document.getElementById('factModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalImage = document.getElementById('modalImage');
const modalNumber = document.getElementById('modalNumber');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalTip = document.getElementById('modalTip');
const modalDiscoverBtn = document.getElementById('modalDiscoverBtn');
const modalPrevBtn = document.getElementById('modalPrevBtn');
const modalNextBtn = document.getElementById('modalNextBtn');
const modalCounter = document.getElementById('modalCounter');
const quizBody = document.getElementById('quizBody');

function loadDiscovered() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function saveDiscovered() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.discovered]));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function getFilteredFacts() {
  const q = state.search.trim().toLowerCase();
  return FACTS.filter((fact) => {
    const matchesTheme = state.filter === 'tot' || fact.theme === state.filter;
    if (!matchesTheme) return false;
    if (!q) return true;
    const haystack = `${fact.text} ${fact.tip} ${THEME_META[fact.theme].label}`.toLowerCase();
    return haystack.includes(q);
  });
}

function padId(id) {
  return String(id).padStart(2, '0');
}

function renderProgress() {
  const count = state.discovered.size;
  const pct = Math.round((count / FACTS.length) * 100);
  progressCount.textContent = count;
  progressFill.style.width = `${pct}%`;
  progressBar.setAttribute('aria-valuenow', String(count));

  if (count === 0) {
    progressMessage.textContent = "Marca cada targeta quan l'hagis llegida per completar la col·lecció!";
  } else if (count < 8) {
    progressMessage.textContent = "Molt bé! Ja comences a descobrir els secrets de l'esquelet.";
  } else if (count < 16) {
    progressMessage.textContent = "Vas genial! Ja portes més d'un terç de la col·lecció.";
  } else if (count < 24) {
    progressMessage.textContent = "Ja quasi ho tens! Ets gairebé un expert o experta en ossos.";
  } else {
    progressMessage.textContent = "🎉 Enhorabona! Has descobert les 24 curiositats de l'esquelet humà!";
  }
}

function renderFacts() {
  const filtered = getFilteredFacts();
  factsGrid.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  const fragment = document.createDocumentFragment();

  filtered.forEach((fact) => {
    const meta = THEME_META[fact.theme];
    const isDiscovered = state.discovered.has(fact.id);

    const card = document.createElement('article');
    card.className = `fact-card${isDiscovered ? ' is-discovered' : ''}`;
    card.dataset.theme = fact.theme;
    card.dataset.id = String(fact.id);

    card.innerHTML = `
      <button type="button" class="card-image-btn" aria-label="Obre la curiositat ${fact.id}">
        <img src="${fact.image}" alt="${fact.alt}" loading="lazy" />
        <span class="fact-number">#${padId(fact.id)}</span>
        <span class="discovered-badge">✓ Descobert</span>
      </button>
      <div class="card-body">
        <div class="card-meta-row">
          <span class="card-kicker">Sabies que...?</span>
          <span class="category-badge">${meta.emoji} ${meta.label}</span>
        </div>
        <p class="card-text">${fact.text}</p>
        <div class="card-footer">
          <button type="button" class="btn-card-open">Veure en gran →</button>
          <button type="button" class="btn-check">${isDiscovered ? '✓ Fet' : '☆ Marca'}</button>
        </div>
      </div>
    `;

    card.querySelector('.card-image-btn').addEventListener('click', () => openModal(fact.id));
    card.querySelector('.btn-card-open').addEventListener('click', () => openModal(fact.id));
    card.querySelector('.btn-check').addEventListener('click', () => toggleDiscovered(fact.id));

    fragment.appendChild(card);
  });

  factsGrid.appendChild(fragment);
}

function toggleDiscovered(factId) {
  if (state.discovered.has(factId)) {
    state.discovered.delete(factId);
  } else {
    state.discovered.add(factId);
  }
  saveDiscovered();
  renderProgress();
  renderFacts();
  if (state.modalFactId === factId) {
    updateModalDiscoverButton(factId);
  }
}

function updateModalDiscoverButton(factId) {
  const isDiscovered = state.discovered.has(factId);
  modalDiscoverBtn.classList.toggle('is-discovered', isDiscovered);
  modalDiscoverBtn.innerHTML = isDiscovered
    ? '<span aria-hidden="true">✓</span> Descobert!'
    : '<span aria-hidden="true">☆</span> Marca com a descobert';
}

function openModal(factId) {
  const fact = FACTS.find((f) => f.id === factId);
  if (!fact) return;

  state.modalFactId = factId;
  const meta = THEME_META[fact.theme];

  modalImage.src = fact.image;
  modalImage.alt = fact.alt;
  modalNumber.textContent = `#${padId(fact.id)}`;
  modalCategory.textContent = `${meta.emoji} ${meta.label}`;
  modalTitle.textContent = fact.text;
  modalTip.textContent = `💡 ${fact.tip}`;
  modalCounter.textContent = `${fact.id} / ${FACTS.length}`;
  updateModalDiscoverButton(fact.id);

  factModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  factModal.hidden = true;
  state.modalFactId = null;
  document.body.style.overflow = '';
}

function stepModal(delta) {
  if (state.modalFactId === null) return;
  const currentIdx = FACTS.findIndex((f) => f.id === state.modalFactId);
  const nextIdx = (currentIdx + delta + FACTS.length) % FACTS.length;
  openModal(FACTS[nextIdx].id);
}

function renderQuiz() {
  if (state.quizFinished) {
    const score = state.quizScore;
    const total = QUIZ_QUESTIONS.length;
    let headline = 'Bona feina!';
    let msg = "Torna a repassar alguna fitxa i ho clavaràs la pròxima vegada!";
    if (score === total) {
      headline = "Ets un crac de l'esquelet!";
      msg = "Has encertat totes les preguntes! Increïble!";
    } else if (score >= total - 2) {
      headline = 'Gairebé perfecte!';
      msg = "Saps un munt de curiositats sobre els ossos del cos.";
    }

    quizBody.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-score">${score} / ${total}</div>
        <h3>${headline}</h3>
        <p>${msg}</p>
        <button type="button" class="btn-pill btn-pill-primary btn-lg" id="restartQuizBtn">Torna a jugar</button>
      </div>
    `;
    document.getElementById('restartQuizBtn').addEventListener('click', () => {
      state.quizIndex = 0;
      state.quizScore = 0;
      state.quizAnswered = false;
      state.quizFinished = false;
      renderQuiz();
    });
    return;
  }

  const q = QUIZ_QUESTIONS[state.quizIndex];
  const fact = FACTS.find((f) => f.id === q.factId);

  quizBody.innerHTML = `
    <div class="quiz-top-row">
      <span>Pregunta ${state.quizIndex + 1} de ${QUIZ_QUESTIONS.length}</span>
      <span>Punts: ${state.quizScore}</span>
    </div>
    <div class="quiz-question-box">
      <img src="${fact.image}" alt="${fact.alt}" />
      <h3>${q.question}</h3>
    </div>
    <div class="quiz-options">
      ${q.options
        .map(
          (opt, idx) =>
            `<button type="button" class="quiz-option" data-idx="${idx}">${opt}</button>`
        )
        .join('')}
    </div>
    <div id="quizFeedbackMount"></div>
  `;

  quizBody.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.addEventListener('click', () => handleQuizAnswer(Number(btn.dataset.idx)));
  });
}

function handleQuizAnswer(selectedIdx) {
  if (state.quizAnswered) return;
  state.quizAnswered = true;

  const q = QUIZ_QUESTIONS[state.quizIndex];
  const isCorrect = selectedIdx === q.answer;
  if (isCorrect) state.quizScore += 1;

  quizBody.querySelectorAll('.quiz-option').forEach((btn) => {
    const idx = Number(btn.dataset.idx);
    btn.disabled = true;
    if (idx === q.answer) btn.classList.add('is-correct');
    else if (idx === selectedIdx) btn.classList.add('is-wrong');
  });

  const mount = document.getElementById('quizFeedbackMount');
  mount.innerHTML = `
    <div class="quiz-feedback">
      <p>${isCorrect ? '🎉 Exacte!' : '😅 Quasi!'} ${q.explain}</p>
      <button type="button" class="btn-pill btn-pill-primary" id="nextQuestionBtn">
        ${state.quizIndex + 1 === QUIZ_QUESTIONS.length ? 'Veure el resultat' : 'Següent pregunta →'}
      </button>
    </div>
  `;

  document.getElementById('nextQuestionBtn').addEventListener('click', () => {
    if (state.quizIndex + 1 >= QUIZ_QUESTIONS.length) {
      state.quizFinished = true;
    } else {
      state.quizIndex += 1;
      state.quizAnswered = false;
    }
    renderQuiz();
  });
}

// Events
filterBar.addEventListener('click', (event) => {
  const chip = event.target.closest('.filter-chip');
  if (!chip) return;
  state.filter = chip.dataset.filter;
  filterBar.querySelectorAll('.filter-chip').forEach((btn) => {
    const active = btn === chip;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  renderFacts();
});

searchInput.addEventListener('input', (event) => {
  state.search = event.target.value;
  renderFacts();
});

clearFiltersBtn.addEventListener('click', () => {
  state.filter = 'tot';
  state.search = '';
  searchInput.value = '';
  filterBar.querySelectorAll('.filter-chip').forEach((btn) => {
    const active = btn.dataset.filter === 'tot';
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  renderFacts();
});

resetProgressBtn.addEventListener('click', () => {
  if (state.discovered.size === 0) return;
  state.discovered.clear();
  saveDiscovered();
  renderProgress();
  renderFacts();
});

openRandomBtn.addEventListener('click', () => {
  const pool = FACTS.filter((f) => f.id !== state.modalFactId);
  const pick = pool[Math.floor(Math.random() * pool.length)];
  openModal(pick.id);
});

modalCloseBtn.addEventListener('click', closeModal);
modalPrevBtn.addEventListener('click', () => stepModal(-1));
modalNextBtn.addEventListener('click', () => stepModal(1));
modalDiscoverBtn.addEventListener('click', () => {
  if (state.modalFactId !== null) toggleDiscovered(state.modalFactId);
});

factModal.addEventListener('click', (event) => {
  if (event.target === factModal) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (factModal.hidden) return;
  if (event.key === 'Escape') closeModal();
  if (event.key === 'ArrowLeft') stepModal(-1);
  if (event.key === 'ArrowRight') stepModal(1);
});

// Init
renderProgress();
renderFacts();
renderQuiz();
