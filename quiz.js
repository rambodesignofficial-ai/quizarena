// StudieSlim — Quiz.js
// DUO & Studiefinanciering — Raman & Efe

const QUIZZES = {
  raman: {
    title: "Basisbeurs & Aanvullende Beurs",
    icon: "📋",
    maker: "Raman",
    difficulty: "Gemiddeld",
    sidebarFact:
      "Sinds 2023 is de basisbeurs terug voor mbo-, hbo- en wo-studenten na het leenstelsel.",
    sidebarExtra:
      "De aanvullende beurs is afhankelijk van het inkomen van je ouders en hoeft niet terugbetaald te worden als je afstudeert.",
    info: {
      title: "Basisbeurs & Aanvullende Beurs",
      body: `
        <p>Studiefinanciering is financiële ondersteuning die de overheid geeft aan studenten via <strong>DUO</strong> (Dienst Uitvoering Onderwijs). Er zijn twee soorten: de <strong>basisbeurs</strong> en de <strong>aanvullende beurs</strong>.</p>
        <p>De basisbeurs is voor alle studenten gelijk. Uitwonende studenten krijgen meer dan thuiswonende studenten, omdat zij hogere woonlasten hebben. Studenten die recht hebben op de basisbeurs, hoeven die niet terug te betalen — <em>mits</em> ze hun diploma halen (dan heet het een prestatiebeurs).</p>
        <p>De aanvullende beurs is afhankelijk van het inkomen van je ouders. Hoe lager het inkomen, hoe hoger de aanvullende beurs. Ook deze beurs hoeft niet terug als je afstudeert op tijd.</p>
        <p>Naast de beurs kun je ook een <strong>studentenlening</strong> afsluiten bij DUO. Die moet je wél terugbetalen, maar tegen een lage rente en over een lange periode.</p>
      `,
      photo:
        "er-werd-hevig-geprotesteerd-tegen-de-afschaffing-van-de-basisbeurs.jpeg",
      photoAlt: "Foto studiefinanciering",
    },
    questions: [
      {
        q: "Wat is DUO?",
        opts: [
          "Een studentenvereniging in Den Haag",
          "De Dienst Uitvoering Onderwijs — de overheidsorganisatie die studiefinanciering regelt",
          "Een bank speciaal voor studenten",
          "Een onderdeel van de gemeente",
        ],
        correct: 1,
        explain:
          "DUO staat voor Dienst Uitvoering Onderwijs. Het is de overheidsorganisatie die studiefinanciering, lesgeld en andere onderwijszaken regelt.",
      },
      {
        q: "Wanneer hoef je de basisbeurs NIET terug te betalen?",
        opts: [
          "Nooit — het is altijd gratis",
          "Als je binnen 10 jaar je diploma haalt",
          "Als je stopt met studeren",
          "Alleen als je al terugbetaald hebt",
        ],
        correct: 1,
        explain:
          "De basisbeurs is een prestatiebeurs. Als je binnen 10 jaar je diploma haalt, hoef je die niet terug te betalen.",
      },
      {
        q: "Wat bepaalt de hoogte van de aanvullende beurs?",
        opts: [
          "Jouw studieresultaten",
          "De stad waar je studeert",
          "Het inkomen van je ouders",
          "Je eigen bijbaan-inkomen",
        ],
        correct: 2,
        explain: "De aanvullende beurs hangt af van het inkomen van je ouders.",
      },
      {
        q: "Wie krijgt meer basisbeurs: een uitwonende of een thuiswonende student?",
        opts: [
          "Thuiswonend — want dat is goedkoper",
          "Uitwonend — want huur en andere lasten zijn hoger",
          "Ze krijgen precies evenveel",
          "Dat hangt af van de studie",
        ],
        correct: 1,
        explain:
          "Uitwonende studenten krijgen meer basisbeurs omdat hun kosten vaak hoger zijn.",
      },
      {
        q: "Wat is een studentenlening bij DUO?",
        opts: [
          "Een gift die je niet hoeft terug te betalen",
          "Geld dat je leent en met rente terugbetaalt na je studie",
          "Een beurs voor topstudenten",
          "Ondersteuning vanuit de gemeente",
        ],
        correct: 1,
        explain: "Een lening moet je later mét rente terugbetalen.",
      },
      {
        q: "In welk jaar werd het leenstelsel afgeschaft en de basisbeurs weer ingevoerd?",
        opts: ["2015", "2019", "2023", "2025"],
        correct: 2,
        explain: "De basisbeurs kwam terug in 2023.",
      },
      {
        q: "Tot welk inkomen van de ouders heb je recht op een aanvullende beurs (globaal)?",
        opts: [
          "Tot €30.000",
          "Tot €70.000",
          "Tot €120.000",
          "Iedereen heeft er recht op",
        ],
        correct: 1,
        explain:
          "Globaal vervalt de aanvullende beurs vaak bij hogere inkomens, rond €70.000.",
      },
      {
        q: "Wat gebeurt er als je je diploma NIET haalt binnen de afgesproken periode?",
        opts: [
          "Niets — de beurs blijft een gift",
          "Je betaalt de beurs terug als lening",
          "Je krijgt een boete van de gemeente",
          "Je studie wordt stopgezet",
        ],
        correct: 1,
        explain: "Dan wordt de prestatiebeurs omgezet in een lening.",
      },
      {
        q: "Welke van onderstaande uitspraken over de basisbeurs is JUIST?",
        opts: [
          "Je ontvangt altijd hetzelfde bedrag, ongeacht je woonsituatie",
          "De basisbeurs is afhankelijk van jouw inkomen",
          "Uitwonende studenten ontvangen meer dan thuiswonende studenten",
          "De basisbeurs is alleen voor hbo-studenten",
        ],
        correct: 2,
        explain:
          "Uitwonende studenten ontvangen meer dan thuiswonende studenten.",
      },
      {
        q: "Via welke organisatie vraag je je studiefinanciering aan?",
        opts: [
          "De gemeente",
          "De belastingdienst",
          "DUO (Dienst Uitvoering Onderwijs)",
          "Je school of instelling",
        ],
        correct: 2,
        explain: "Studiefinanciering vraag je aan via DUO.",
      },
    ],
  },

  efe: {
    title: "Terugbetalen & OV-kaart",
    icon: "💳",
    maker: "Efe",
    difficulty: "Makkelijk",
    sidebarFact:
      "Studenten met een OV-kaart mogen gratis reizen in heel Nederland, maar alleen op specifieke dagen.",
    sidebarExtra:
      "Na je afstuderen heb je maximaal 35 jaar om je lening terug te betalen — en je betaalt nooit meer dan je kunt missen.",
    info: {
      title: "Terugbetalen & OV-kaart",
      body: `
        <p>Als student bij DUO heb je misschien ook een <strong>OV-kaart</strong>. Daarmee kun je gratis met het openbaar vervoer reizen — maar niet zomaar wanneer je wilt. Je kiest zelf of je door de week of in het weekend gratis reist.</p>
        <p>Als je klaar bent met studeren, moet je je <strong>lening terugbetalen</strong>. Je hebt daarvoor maximaal <strong>35 jaar</strong> de tijd. Het maandelijkse bedrag dat je terugbetaalt, is afhankelijk van wat je verdient: verdien je weinig, dan betaal je weinig terug.</p>
        <p>Je OV-kaart stopt automatisch als je geen recht meer hebt op studiefinanciering. Als je je kaart te lang blijft gebruiken terwijl je daar geen recht meer op hebt, moet je het te veel gebruikte bedrag terugbetalen aan DUO.</p>
      `,
      photo: "OV-chipkaart.jpg",
      photoAlt: "OV-chipkaart voor studenten",
    },
    questions: [
      {
        q: "Op hoeveel jaar heb je maximaal om je DUO-lening terug te betalen?",
        opts: ["5 jaar", "15 jaar", "25 jaar", "35 jaar"],
        correct: 3,
        explain: "Je hebt maximaal 35 jaar de tijd om terug te betalen.",
      },
      {
        q: "Wat is de OV-kaart voor studenten?",
        opts: [
          "Een bankpas speciaal voor studenten",
          "Een kaart waarmee je gratis kunt reizen met het openbaar vervoer",
          "Een korting op vliegreizen",
          "Een pas voor de bibliotheek",
        ],
        correct: 1,
        explain:
          "Met de OV-kaart reis je gratis of met korting in het openbaar vervoer.",
      },
      {
        q: "Hoeveel reisdagen per week kun je kiezen bij de OV-kaart?",
        opts: [
          "7 dagen per week — altijd gratis",
          "Je kiest doordeweeks (ma-vr) OF weekend (za-zo)",
          "3 vaste dagen",
          "1 dag per week",
        ],
        correct: 1,
        explain: "Je kiest óf week óf weekend.",
      },
      {
        q: "Wat houdt het draagkrachtbeginsel bij terugbetalen in?",
        opts: [
          "Je betaalt altijd een vast bedrag per maand",
          "Je betaalt terug op basis van wat je verdient — meer verdienen = meer terugbetalen",
          "Je moet alles in één keer terugbetalen",
          "Je ouders betalen mee",
        ],
        correct: 1,
        explain: "Hoe meer je verdient, hoe meer je terugbetaalt.",
      },
      {
        q: "Wanneer stopt je recht op de OV-kaart?",
        opts: [
          "Als je 25 jaar wordt",
          "Als je geen recht meer hebt op studiefinanciering",
          "Na 4 jaar studie, altijd",
          "Nooit — je houdt hem",
        ],
        correct: 1,
        explain:
          "Je recht stopt zodra je geen recht meer hebt op studiefinanciering.",
      },
      {
        q: "Wat moet je doen als je na je studie te lang door hebt gereisd met de OV-kaart?",
        opts: [
          "Niets — DUO weet het niet",
          "Je krijgt een brief maar hoeft niets te doen",
          "Je betaalt het te veel gebruikte bedrag terug aan DUO",
          "Je betaalt een boete aan het openbaar vervoer",
        ],
        correct: 2,
        explain: "Te lang gebruiken betekent terugbetalen aan DUO.",
      },
      {
        q: "Wanneer begin je officieel met terugbetalen?",
        opts: [
          "Meteen nadat je stopt met studeren",
          "Na een aflossingsvrije periode van 2 jaar na het einde van je studie",
          "Na 5 jaar werken",
          "Als je 30 jaar oud bent",
        ],
        correct: 1,
        explain:
          "Na je studie krijg je eerst een aflossingsvrije periode van 2 jaar.",
      },
      {
        q: "Welke uitspraak over de rente op je DUO-lening is JUIST?",
        opts: [
          "De rente is altijd 0%",
          "De rente is gelijk aan die van een commerciële bank",
          "De rente is relatief laag en gekoppeld aan de staatsrente",
          "Er is geen rente, maar je betaalt administratiekosten",
        ],
        correct: 2,
        explain:
          "De rente bij DUO is gekoppeld aan de staatsrente en meestal lager dan bij banken.",
      },
      {
        q: "Wat kun je doen als je tijdelijk niet kunt terugbetalen?",
        opts: [
          "Niets — je moet altijd betalen",
          "Een betalingspauze aanvragen bij DUO",
          "De schuld doorverkopen",
          "Direct naar de rechter",
        ],
        correct: 1,
        explain: "Je kunt bij DUO een betalingspauze aanvragen.",
      },
      {
        q: "Wat is de eerste stap als je wil weten hoeveel je hebt geleend bij DUO?",
        opts: [
          "Bellen met de gemeente",
          "Inloggen op Mijn DUO via duo.nl",
          "Je bank vragen",
          "Je school vragen",
        ],
        correct: 1,
        explain: "Je ziet je gegevens via Mijn DUO.",
      },
    ],
  },
};

// state
let activeQuiz = null;
let qIndex = 0;
let score = 0;
let answered = false;
let playerName = "";
let board = JSON.parse(localStorage.getItem("studieslim_lb") || "[]");

// views
function show(id) {
  ["v-selection", "v-quiz", "v-results"].forEach((viewId) => {
    const el = document.getElementById(viewId);
    if (!el) return;

    if (viewId === id) {
      el.classList.remove("view-hidden");
    } else {
      el.classList.add("view-hidden");
    }
  });
}

function backToSelection() {
  activeQuiz = null;
  qIndex = 0;
  score = 0;
  answered = false;
  show("v-selection");
}

// start quiz
function startQuiz(id) {
  const quiz = QUIZZES[id];
  if (!quiz) return;

  activeQuiz = id;
  qIndex = 0;
  score = 0;
  answered = false;

  show("v-quiz");

  const sidebarFact = document.getElementById("sidebar-fact");
  const sidebarExtra = document.getElementById("sidebar-extra");
  const sidebarPhoto = document.getElementById("sidebar-photo");
  const infoTitle = document.getElementById("info-title");
  const infoBody = document.getElementById("info-body");
  const infoPhoto = document.getElementById("info-photo");

  if (sidebarFact) sidebarFact.textContent = quiz.sidebarFact;
  if (sidebarExtra) sidebarExtra.textContent = quiz.sidebarExtra;

  if (sidebarPhoto) {
    sidebarPhoto.src = quiz.info.photo;
    sidebarPhoto.alt = quiz.info.photoAlt;
  }

  const infoBlock = document.getElementById("info-block");
  const nameRow = document.getElementById("name-row");
  const qCard = document.getElementById("q-card");

  if (infoBlock) infoBlock.classList.remove("view-hidden");
  if (nameRow) nameRow.classList.add("view-hidden");
  if (qCard) qCard.classList.add("view-hidden");

  if (infoTitle) infoTitle.textContent = quiz.info.title;
  if (infoBody) infoBody.innerHTML = quiz.info.body;

  if (infoPhoto) {
    infoPhoto.innerHTML = `<img src="${quiz.info.photo}" alt="${quiz.info.photoAlt}" class="quiz-media">`;
  }
}

function beginQuiz() {
  const infoBlock = document.getElementById("info-block");
  const nameRow = document.getElementById("name-row");
  const qCard = document.getElementById("q-card");

  if (infoBlock) infoBlock.classList.add("view-hidden");
  if (nameRow) nameRow.classList.remove("view-hidden");
  if (qCard) qCard.classList.remove("view-hidden");

  renderQ();
}

// render question
function renderQ() {
  const quiz = QUIZZES[activeQuiz];
  if (!quiz) return;

  const q = quiz.questions[qIndex];
  const total = quiz.questions.length;
  answered = false;

  const progFill = document.getElementById("prog-fill");
  const progLabel = document.getElementById("prog-label");
  const qText = document.getElementById("q-text");
  const answersWrap = document.getElementById("answers");
  const feedback = document.getElementById("feedback");
  const nextBtn = document.getElementById("next-btn");

  if (progFill) progFill.style.width = `${((qIndex + 1) / total) * 100}%`;
  if (progLabel) progLabel.textContent = `Vraag ${qIndex + 1} / ${total}`;
  if (qText) qText.textContent = q.q;

  if (answersWrap) {
    answersWrap.innerHTML = "";
    const letters = ["A", "B", "C", "D"];

    q.opts.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "answer-btn";
      btn.type = "button";
      btn.innerHTML = `<span class="ans-key">${letters[i]}</span>${opt}`;
      btn.onclick = () => pick(i);
      answersWrap.appendChild(btn);
    });
  }

  if (feedback) {
    feedback.className = "feedback";
    feedback.textContent = "";
  }

  if (nextBtn) {
    nextBtn.classList.add("view-hidden");
    nextBtn.style.display = "";
  }
}

function pick(idx) {
  if (answered) return;
  answered = true;

  const quiz = QUIZZES[activeQuiz];
  if (!quiz) return;

  const q = quiz.questions[qIndex];
  const buttons = document.querySelectorAll(".answer-btn");
  const feedback = document.getElementById("feedback");
  const nextBtn = document.getElementById("next-btn");

  buttons.forEach((btn, i) => {
    btn.disabled = true;

    if (i === q.correct) {
      btn.classList.add("correct");
    } else if (i === idx && idx !== q.correct) {
      btn.classList.add("wrong");
    }
  });

  if (feedback) {
    if (idx === q.correct) {
      score++;
      feedback.className = "feedback correct";
      feedback.textContent = `✓ Goed! ${q.explain}`;
    } else {
      feedback.className = "feedback wrong";
      feedback.textContent = `✗ Helaas. ${q.explain}`;
    }
  }

  if (nextBtn) {
    const isLast = qIndex === quiz.questions.length - 1;
    nextBtn.classList.remove("view-hidden");
    nextBtn.textContent = isLast ? "Bekijk mijn score →" : "Volgende vraag →";
  }
}

function nextQ() {
  qIndex++;

  if (qIndex < QUIZZES[activeQuiz].questions.length) {
    renderQ();
  } else {
    showResults();
  }
}

// results
function showResults() {
  const quiz = QUIZZES[activeQuiz];
  if (!quiz) return;

  const total = quiz.questions.length;
  const pct = Math.round((score / total) * 100);

  const pnameInput = document.getElementById("pname");
  playerName =
    pnameInput && pnameInput.value.trim() ? pnameInput.value.trim() : "Anoniem";

  board.push({
    name: playerName,
    score,
    tot: total,
    pct,
    quiz: quiz.title,
    date: new Date().toLocaleDateString("nl-NL"),
  });

  board.sort((a, b) => b.pct - a.pct);
  if (board.length > 10) board = board.slice(0, 10);
  localStorage.setItem("studieslim_lb", JSON.stringify(board));

  show("v-results");

  const resSub = document.getElementById("res-sub");
  const scoreBig = document.getElementById("score-big");
  const donut = document.getElementById("score-donut");
  const badgeEmoji = document.getElementById("badge-emoji");
  const badgeText = document.getElementById("badge-text");
  const resultGrid = document.getElementById("result-grid");

  if (resSub) resSub.textContent = `${playerName} · ${quiz.title}`;
  if (scoreBig) scoreBig.textContent = `${score}/${total}`;

  if (donut) {
    donut.style.setProperty("--pct", pct);
    const color =
      pct >= 70 ? "var(--blue)" : pct >= 40 ? "var(--amber)" : "var(--red)";
    donut.style.background = `conic-gradient(${color} calc(${pct} * 1%), #e5e8f0 0)`;
  }

  const badges = [
    [100, "🏆", "Perfect! Jij weet alles over DUO."],
    [80, "🥇", "Uitstekend resultaat!"],
    [60, "🥈", "Goed gedaan!"],
    [40, "🥉", "Aardige poging, oefen nog wat."],
    [0, "📖", "Lees de informatiepagina nog eens."],
  ];

  const foundBadge = badges.find(([min]) => pct >= min);
  if (foundBadge) {
    const [, emoji, text] = foundBadge;
    if (badgeEmoji) badgeEmoji.textContent = emoji;
    if (badgeText) badgeText.textContent = text;
  }

  if (resultGrid) {
    resultGrid.innerHTML = "";

    quiz.questions.slice(0, 3).forEach((question, i) => {
      const card = document.createElement("div");
      card.className = "result-item";
      card.innerHTML = `
        <div class="ri-num">Vraag ${i + 1}</div>
        <p>${question.q.length > 75 ? `${question.q.slice(0, 75)}…` : question.q}</p>
        <p class="result-answer">✓ ${question.opts[question.correct]}</p>
      `;
      resultGrid.appendChild(card);
    });
  }

  renderBoard();
}

function renderBoard() {
  const el = document.getElementById("lb-body");
  if (!el) return;

  el.innerHTML = "";
  const medals = ["gold", "silver", "bronze"];

  if (!board.length) {
    el.innerHTML =
      '<div class="lb-empty">Nog geen scores. Jij bent de eerste!</div>';
    return;
  }

  board.slice(0, 8).forEach((entry, i) => {
    const row = document.createElement("div");
    row.className = "lb-row";
    row.innerHTML = `
      <span class="lb-rank ${medals[i] || ""}">#${i + 1}</span>
      <span class="lb-name">${entry.name} <small>· ${entry.quiz}</small></span>
      <span class="lb-score">${entry.score}/${entry.tot} (${entry.pct}%)</span>
    `;
    el.appendChild(row);
  });
}

function retryQuiz() {
  const id = activeQuiz;
  backToSelection();

  if (id) {
    setTimeout(() => startQuiz(id), 30);
  }
}
