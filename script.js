/* =============================================
   Prisen du ikke ser — Fairtrade Campaign JS
   ============================================= */

/* ----- NAV: scroll state ----- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ----- REVEAL ANIMATIONS on scroll ----- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay || (Array.from(el.parentElement?.children || []).indexOf(el) * 80);
        setTimeout(() => el.classList.add('visible'), parseInt(delay));
        revealObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el, i) => {
  el.dataset.delay = i * 60;
  revealObserver.observe(el);
});

/* ----- PRICE BREAKDOWN ----- */
const products = {
  sjokolade: {
    name: 'for en 100g sjokolade',
    total: '35 kr',
    farmerKr: '1,40',
    farmerPct: 4,
    farmerNote: 'Kakaobonden i Elfenbenskysten sitter igjen med rundt 4 % av prisen du betalte.',
    breakdown: [
      { label: 'Kakao-bonde',        pct: 4,  cls: 'farmer' },
      { label: 'Transport & toll',   pct: 8,  cls: 'transport' },
      { label: 'Produsent / merke',  pct: 35, cls: 'brand' },
      { label: 'Butikk / detaljist', pct: 40, cls: 'retail' },
      { label: 'Annet',              pct: 13, cls: 'other' },
    ],
  },
  kaffe: {
    name: 'for 250g kaffebønner',
    total: '89 kr',
    farmerKr: '4,45',
    farmerPct: 5,
    farmerNote: 'Kaffe-bonden i Etiopia tjener omtrent 5 % av hva du betaler for posen i butikken.',
    breakdown: [
      { label: 'Kaffe-bonde',        pct: 5,  cls: 'farmer' },
      { label: 'Transport & toll',   pct: 10, cls: 'transport' },
      { label: 'Breneri / merke',    pct: 38, cls: 'brand' },
      { label: 'Butikk / detaljist', pct: 37, cls: 'retail' },
      { label: 'Annet',              pct: 10, cls: 'other' },
    ],
  },
  banan: {
    name: 'for 1 kg bananer',
    total: '19 kr',
    farmerKr: '0,95',
    farmerPct: 5,
    farmerNote: 'For et kilo bananer sitter den latinamerikanske bonden igjen med rundt 5 % av prisen.',
    breakdown: [
      { label: 'Bonde',              pct: 5,  cls: 'farmer' },
      { label: 'Transport & toll',   pct: 25, cls: 'transport' },
      { label: 'Importør / merke',   pct: 28, cls: 'brand' },
      { label: 'Butikk / detaljist', pct: 33, cls: 'retail' },
      { label: 'Annet',              pct: 9,  cls: 'other' },
    ],
  },
  bomull: {
    name: 'for én hvit t-skjorte',
    total: '199 kr',
    farmerKr: '3,98',
    farmerPct: 2,
    farmerNote: 'Bomullsbonden og tekstilarbeiderne i Bangladesh tjener tilsammen bare ca. 2 % av plaggprisen.',
    breakdown: [
      { label: 'Bonde + arbeider',   pct: 2,  cls: 'farmer' },
      { label: 'Råvare & frakt',     pct: 18, cls: 'transport' },
      { label: 'Produsent / merke',  pct: 40, cls: 'brand' },
      { label: 'Butikk / detaljist', pct: 30, cls: 'retail' },
      { label: 'Annet',              pct: 10, cls: 'other' },
    ],
  },
};

let currentProduct = 'sjokolade';

function renderBreakdown(key) {
  const p = products[key];
  document.getElementById('total-price').textContent   = p.total;
  document.getElementById('product-name').textContent  = p.name;
  document.getElementById('farmer-cut').textContent    = p.farmerKr;

  const barsEl = document.getElementById('breakdown-bars');
  barsEl.innerHTML = p.breakdown.map(b => `
    <div class="bar-row">
      <span class="bar-label">${b.label}</span>
      <div class="bar-track">
        <div class="bar-fill ${b.cls}" style="width:0%" data-pct="${b.pct}">
          <span class="bar-pct">${b.pct}%</span>
        </div>
      </div>
    </div>
  `).join('');

  /* Animate bars on next frame */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      barsEl.querySelectorAll('.bar-fill').forEach(fill => {
        fill.style.width = fill.dataset.pct + '%';
      });
    });
  });

  document.getElementById('farmer-callout').innerHTML = `
    <div class="fc-amount">${p.farmerKr} kr</div>
    <div class="fc-text">
      <strong>Bonden får ${p.farmerPct}%</strong><br/>
      ${p.farmerNote}
    </div>
  `;
}

renderBreakdown('sjokolade');

document.querySelectorAll('.prod-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.prod-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentProduct = btn.dataset.product;
    renderBreakdown(currentProduct);
  });
});

/* ----- QUIZ ----- */
const quizData = [
  {
    q: 'Hvor stor andel av kaffeprisens går til bonden?',
    options: ['Rundt 50%', 'Rundt 30%', 'Rundt 5–10%', 'Ingenting'],
    correct: 2,
    feedback: 'Kaffe-bonden sitter igjen med bare 5–10 % av utsalgsprisen. Resten fordeles mellom transport, breneri, merke og butikk.',
  },
  {
    q: 'Hva betyr Fairtrade-premien?',
    options: [
      'Produktet er dyrere enn andre',
      'Et ekstra beløp til lokalsamfunnet bøndene selv bestemmer over',
      'Bonden får betalt dobbel lønn',
      'Varene er laget i Europa',
    ],
    correct: 1,
    feedback: 'Fairtrade-premien er et ekstra beløp utover prisen — som bøndenes kooperativ selv bestemmer hva skal brukes til. Skole, brønner, helsehjelp eller veier.',
  },
  {
    q: 'Hvor mange bønder og arbeidere er med i Fairtrade-systemet?',
    options: ['Ca. 50 000', 'Ca. 500 000', 'Ca. 1,8 millioner', 'Over 10 millioner'],
    correct: 2,
    feedback: 'Over 1,8 millioner bønder og arbeidere i mer enn 70 land er med i Fairtrade-systemet. Og stadig flere.',
  },
  {
    q: 'Hva garanterer Fairtrade-sertifisering?',
    options: [
      'At produktet er 100% organisk',
      'At produktet er produsert i Norge',
      'En garantert minstepris og forbud mot barnearbeid',
      'At produktet er billigst mulig',
    ],
    correct: 2,
    feedback: 'Fairtrade garanterer en minstepris slik at bønder ikke taper selv om markedsprisen faller — og stiller strenge krav til arbeidsforhold, inkludert forbud mot barnearbeid.',
  },
  {
    q: 'Hvilket land produserer mest kakao i verden?',
    options: ['Brasil', 'Ghana', 'Elfenbenskysten', 'Ecuador'],
    correct: 2,
    feedback: 'Elfenbenskysten (Côte d\'Ivoire) er verdens største kakaoprodusent med omtrent 40–45 % av global produksjon — men kakaobøndene er blant de fattigste i verden.',
  },
];

let quizIndex   = 0;
let quizScore   = 0;
let answered    = false;

function renderQuiz() {
  const box = document.getElementById('quiz-box');
  if (quizIndex >= quizData.length) {
    const pct = Math.round((quizScore / quizData.length) * 100);
    let msg = quizScore <= 1
      ? 'Du lærte noe nytt i dag. Del siden med noen som trenger det.'
      : quizScore <= 3
      ? 'Du vet mer enn de fleste. Et Fairtrade-valg i dag?'
      : 'Imponerende! Du er klar til å spre budskapet.';
    box.innerHTML = `
      <div class="quiz-done">
        <div class="done-score">${quizScore}/${quizData.length}</div>
        <p style="font-family:var(--font-display);font-size:1.6rem;color:var(--white);letter-spacing:0.05em;margin-bottom:0.5rem;text-transform:uppercase;">${msg}</p>
        <p>${pct >= 60 ? '🌍 Del kampanjen — spre kunnskapen.' : '📚 Scroll opp og les mer — del det du lærte.'}</p>
        <button class="quiz-next" onclick="restartQuiz()" style="margin-top:1.5rem;">Ta quizen igjen →</button>
      </div>
    `;
    return;
  }

  const q = quizData[quizIndex];
  answered = false;
  box.innerHTML = `
    <div class="quiz-progress">Spørsmål ${quizIndex + 1} av ${quizData.length}</div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-options">
      ${q.options.map((opt, i) => `
        <button class="quiz-option" data-index="${i}">${opt}</button>
      `).join('')}
    </div>
    <div class="quiz-feedback" id="quiz-feedback" style="display:none;"></div>
  `;

  box.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const chosen = parseInt(btn.dataset.index);
      const correct = q.correct;

      box.querySelectorAll('.quiz-option').forEach((b, i) => {
        b.disabled = true;
        if (i === correct) b.classList.add('correct');
        else if (i === chosen) b.classList.add('wrong');
      });

      if (chosen === correct) quizScore++;

      const fb = document.getElementById('quiz-feedback');
      fb.textContent = q.feedback;
      fb.style.display = 'block';

      const nextBtn = document.createElement('button');
      nextBtn.className = 'quiz-next';
      nextBtn.textContent = quizIndex < quizData.length - 1 ? 'Neste spørsmål →' : 'Se resultatet →';
      nextBtn.addEventListener('click', () => { quizIndex++; renderQuiz(); });
      box.appendChild(nextBtn);
    });
  });
}

function restartQuiz() {
  quizIndex = 0;
  quizScore = 0;
  renderQuiz();
}

renderQuiz();

/* ----- SHARE BUTTON ----- */
document.getElementById('share-btn').addEventListener('click', () => {
  const url = window.location.href;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(showToast);
  } else {
    const ta = document.createElement('textarea');
    ta.value = url;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast();
  }
});

function showToast() {
  const toast = document.getElementById('share-toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ----- SMOOTH hero reveal on load ----- */
document.addEventListener('DOMContentLoaded', () => {
  const heroEls = document.querySelectorAll('.hero .reveal');
  heroEls.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 150);
  });
});