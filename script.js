const PARTICIPANTS = [
  { id: 1,  name: 'Михаил Корягин',      gender: 'm', photo: '1'  },
  { id: 2,  name: 'Алексей Крутов',      gender: 'm', photo: '2'  },
  { id: 3,  name: 'Максим Кочетков',     gender: 'm', photo: '3'  },
  { id: 4,  name: 'Владимир Новожилов',  gender: 'm', photo: '4'  },
  { id: 5,  name: 'Александр Черенков',  gender: 'm', photo: '5'  },
  { id: 6,  name: 'Тимур Смирнов',       gender: 'm', photo: '6'  },
  { id: 7,  name: 'Наталья Мансурова',   gender: 'f', photo: '7'  },
  { id: 8,  name: 'Анна Крутова',        gender: 'f', photo: '8'  },
  { id: 9,  name: 'Екатерина Кочеткова', gender: 'f', photo: '9'  },
  { id: 10, name: 'Олеся Новожилова',    gender: 'f', photo: '10' },
  { id: 11, name: 'Наталья Задумова',    gender: 'f', photo: '11' },
  { id: 12, name: 'Елена Василькова',    gender: 'f', photo: '12' },
  { id: 13, name: 'Светлана Смирнова',   gender: 'f', photo: '13' }
];

const ICONS = {
  king: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18h18l-2-11-4.5 4L12 5l-2.5 6L5 7l-2 11z"/><path d="M4 21h16"/></svg>',
  queen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18h18l-1.5-9-4 3.5L12 6l-3.5 6.5-4-3.5L3 18z"/><path d="M12 2.5l1.2 1.8L12 6l-1.2-1.7L12 2.5z"/><path d="M5 21h14"/></svg>',
  aura: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z"/><path d="M19 3v3M17.5 4.5h3M5 18v2.5M3.75 19.25h2.5"/></svg>',
  mvp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z"/></svg>',
  dancer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  joker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 8l2.5 4-2.5 4-2.5-4L12 8z"/><circle cx="7.5" cy="6.5" r=".7" fill="currentColor"/><circle cx="16.5" cy="17.5" r=".7" fill="currentColor"/></svg>',
  meme: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 3 4 3 4-3 4-3"/><path d="M8.5 9.5l1.5 1-1.5 1"/><path d="M15.5 9.5l-1.5 1 1.5 1"/></svg>',
  chill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5"/></svg>',
  board: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor"/></svg>',
  keeper: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3.5v5.5c0 5.2-3.4 8.7-8 10-4.6-1.3-8-4.8-8-10V6.5L12 3z"/><path d="M9 12.2l2 2 4-4.2"/></svg>',
  mom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.7-9.2-9C1.5 8.1 3.7 5 7 5c2 0 3.7 1.1 5 2.8C13.3 6.1 15 5 17 5c3.3 0 5.5 3.1 4.2 6.5-1.7 4.3-9.2 9-9.2 9z"/></svg>',
  late: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M5 3L2 6M19 3l3 3"/></svg>',
  afk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20v-9a7 7 0 0 1 14 0v9l-2.3-1.8-2.3 1.8-2.4-1.8-2.4 1.8-2.3-1.8L5 20z"/><circle cx="9.5" cy="11" r="1" fill="currentColor"/><circle cx="14.5" cy="11" r="1" fill="currentColor"/></svg>'
};

const NOMINATIONS = [
  ['king',   'SHINE KING',        'Король вечера',         'Главная опора, авторитет и звезда компании. Человек, рядом с которым любой вечер становится масштабнее, а любой вопрос — решаемым.', 'm'],
  ['queen',  'SHINE QUEEN',       'Королева года',         'Самая яркая, эффектная и обворожительная. Та, кто одним своим появлением задаёт тон, стиль и настроение всему вечеру.', 'f'],
  ['aura',   'SHINE AURA',        'Харизма года',          'Природное обаяние, которое невозможно не заметить. Достаточно просто зайти в комнату — и все взгляды уже прикованы к этому человеку.'],
  ['mvp',    'SHINE MVP',         'Главный двигатель',     'Мотор и сердце нашей компании. Человек, который всех соберёт, всё организует и вытащит на себе любую движуху.'],
  ['dancer', 'SHINE DANCER',      'Двигатель вечеринок',   'Главная искра танцпола. Первым выходит танцевать и заряжает энергией так, что усидеть на месте просто невозможно.'],
  ['joker',  'SHINE JOKER',       'Шутник года',           'Главный поставщик метких фраз, анекдотов и отличного настроения. С ним любая пауза превращается в повод посмеяться до слёз.'],
  ['meme',   'SHINE MEME',        'Тот, над кем смеются',  'Главный герой наших любимых историй и самых добрых подколов. Без его приключений компания потеряла бы половину легендарных шуток.'],
  ['chill',  'SHINE CHILL',       'Абсолютное спокойствие','Человек-дзен. Вокруг может твориться любая суета, а он остаётся невозмутимым, расслабленным и на своей идеальной волне.'],
  ['board',  'SHINE BOARD GAMES', 'Настольные игры года',  'Главный стратег и хранитель коробок с играми. Всегда принесёт что-то новое, терпеливо объяснит правила и превратит вечер в азартную битву.'],
  ['keeper', 'SHINE KEEPER',      'Хранитель порядка',     'Человек, на котором держатся уют, гармония и здравый смысл. У него всегда всё под контролем и на своих местах.'],
  ['mom',    'SHINE MOM',         'Мама года',             'Самая заботливая, тёплая и незаменимая. Та, без которой не обходится ни одно важное дело и на чьей поддержке держится целый мир.', 'f'],
  ['late',   'SHINE LATE',        'Опоздание года',        'Мастер эффектного появления. Приходит позже всех, но каким-то чудом всегда успевает ровно к самому интересному.'],
  ['afk',    'SHINE AFK',         'Человек-призрак',       'Легенда нашей компании: вроде бы всегда с нами, но периодически загадочно пропадает с радаров и появляется в самый неожиданный момент.']
].map(([iconKey, title, subtitle, description, gender], i) => ({
  id: i + 1,
  svg: ICONS[iconKey],
  title,
  subtitle,
  description,
  candidates: PARTICIPANTS.filter(p => !gender || p.gender === gender)
}));

const $ = id => document.getElementById(id);
const votedKey = 'shine2026_voted';
let ballot = {}, activeIndex = 0, opener = null;
let voted = false;
try { voted = localStorage.getItem(votedKey) === 'true'; } catch {}

function node(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
}

function photo(person, mini = false) {
  const holder = node('span', mini ? 'mini-avatar' : 'portrait');
  if (mini) holder.textContent = String(person.id).padStart(2, '0');
  else holder.append(node('span', 'slot-number', String(person.id).padStart(2, '0')));
  const img = new Image();
  img.alt = '';
  img.loading = 'lazy';
  const extensions = ['png', 'jpg', 'jpeg', 'PNG', 'JPG', 'JPEG'];
  let index = 0;
  img.onerror = () => {
    index++;
    if (index < extensions.length) img.src = 'photos/' + person.photo + '.' + extensions[index];
    else img.remove();
  };
  img.src = 'photos/' + person.photo + '.' + extensions[index];
  if (mini) holder.append(img);
  return { holder, img };
}

function render() {
  const count = Object.keys(ballot).length;
  $('progress-label').textContent = 'Выбрано: ' + count + ' из 13 номинаций';
  $('progress-meter').value = count;
  $('send').disabled = count !== NOMINATIONS.length || voted;

  const cards = NOMINATIONS.map((n, i) => {
    const card = node('article', 'nomination-card');
    const icon = node('span', 'nomination-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = n.svg;

    card.append(
      icon,
      node('span', 'number', String(n.id).padStart(2, '0') + ' / ' + n.candidates.length + ' участников'),
      node('h3', '', n.title),
      node('p', 'subtitle', n.subtitle),
      node('p', 'description', n.description)
    );

    const selected = n.candidates.find(c => c.id === ballot[n.id]);
    const status = node('div', 'selection' + (selected ? ' has-vote' : ''));
    if (selected) status.append(photo(selected, true).holder, node('span', '', '✓ ' + selected.name));
    else status.textContent = 'Не выбрано';

    const button = node('button', 'button ' + (i < 2 ? 'orange' : ''), i < 2 ? 'ВЫБРАТЬ КАНДИДАТА' : 'ГОЛОСОВАТЬ');
    button.type = 'button';
    button.onclick = () => openNomination(i, button);
    card.append(status, button);
    return card;
  });

  $('royals').replaceChildren(...cards.slice(0, 2));
  $('carousel').replaceChildren(...cards.slice(2));
}

function showThanks(repeat) {
  voted = true;
  $('voting-content').hidden = true;
  $('ballot-bar').hidden = true;
  document.querySelectorAll('nav a').forEach(link => link.hidden = true);
  $('thanks').hidden = false;
  if (repeat) {
    $('thanks-description').textContent = 'С этого устройства уже проголосовали. Спасибо, что разделили с нами этот яркий год!';
  }
}

function openNomination(i, trigger) {
  if (voted) return;
  activeIndex = i;
  opener = trigger || opener;
  renderCandidates();
  if (!$('candidate-dialog').open) {
    $('candidate-dialog').showModal();
    document.body.classList.add('modal-open');
  }
  $('candidate-dialog').scrollTop = 0;
}

function renderCandidates() {
  const n = NOMINATIONS[activeIndex];
  $('modal-number').textContent = String(n.id).padStart(2, '0') + ' / 13 • ' + n.candidates.length + ' участников';
  $('modal-title').innerHTML = '<span class="modal-title-icon" aria-hidden="true">' + n.svg + '</span><span>' + n.title + '</span>';
  $('modal-description').innerHTML = '<strong>' + n.subtitle + '.</strong> ' + n.description;

  $('candidates').replaceChildren(...n.candidates.map(c => {
    const b = node('button', 'candidate' + (ballot[n.id] === c.id ? ' selected' : ''));
    b.type = 'button';
    b.setAttribute('aria-label', c.name);
    b.setAttribute('aria-pressed', String(ballot[n.id] === c.id));
    const p = photo(c);
    b.append(p.holder, p.img, node('span', 'candidate-name', c.name));
    b.onclick = () => { ballot[n.id] = c.id; renderCandidates(); render(); };
    return b;
  }));

  const selected = n.candidates.find(c => c.id === ballot[n.id]);
  $('selection-label').textContent = selected ? 'Твой выбор: ' + selected.name : 'Выбери одного кандидата';
  $('save-next').disabled = !selected;
  $('save-next').textContent = activeIndex === NOMINATIONS.length - 1 ? 'Сохранить и закрыть ✓' : 'Сохранить и перейти к следующей номинации →';
}

$('close-candidates').onclick = () => $('candidate-dialog').close();
$('candidate-dialog').addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  const buttons = document.querySelectorAll('#royals .nomination-card button, #carousel .nomination-card button');
  (buttons[activeIndex] || opener || $('send')).focus();
});
$('save-next').onclick = () => {
  if (!ballot[NOMINATIONS[activeIndex].id]) return;
  if (activeIndex < NOMINATIONS.length - 1) openNomination(activeIndex + 1);
  else $('candidate-dialog').close();
};
$('candidate-dialog').addEventListener('click', e => {
  if (e.target !== $('candidate-dialog')) return;
  const r = e.target.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
});
$('carousel-prev').onclick = () => $('carousel').scrollBy({ left: -$('carousel').clientWidth * .8, behavior: 'smooth' });
$('carousel-next').onclick = () => $('carousel').scrollBy({ left: $('carousel').clientWidth * .8, behavior: 'smooth' });
$('carousel').addEventListener('wheel', e => {
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.shiftKey) return;
  e.preventDefault();
  $('carousel').scrollLeft += e.deltaY;
}, { passive: false });

$('send').onclick = () => {
  if (voted || !NOMINATIONS.every(n => n.candidates.some(c => c.id === ballot[n.id]))) return;
  try { localStorage.setItem(votedKey, 'true'); } catch {
    $('status').textContent = 'Не удалось сохранить отметку в браузере. Разрешите локальное хранилище и повторите.';
    return;
  }
  ballot = {};
  showThanks(false);
  $('thanks').scrollIntoView({ behavior: 'smooth', block: 'center' });
  $('thanks').focus({ preventScroll: true });
};

window.addEventListener('storage', e => {
  if (e.key === votedKey && e.newValue === 'true') {
    if ($('candidate-dialog').open) $('candidate-dialog').close();
    ballot = {};
    showThanks(true);
  }
});

if (voted) showThanks(true);
else render();

// Static decorative sculpture, independent of external resources.
const canvas = $('fallback'), ctx = canvas.getContext('2d');
function drawTrophy() {
  const width = canvas.clientWidth, height = canvas.clientHeight;
  if (!width || !height || !ctx) return;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(width / 2, height / 2);
  const g = ctx.createLinearGradient(-width * .18, 0, width * .18, 0);
  g.addColorStop(0, '#4a1c00');
  g.addColorStop(.4, '#ffc783');
  g.addColorStop(.6, '#ff8800');
  g.addColorStop(1, '#713008');
  ctx.fillStyle = g;
  ctx.shadowBlur = 35;
  ctx.shadowColor = '#ff5e0070';
  ctx.beginPath();
  ctx.moveTo(0, -height * .34);
  ctx.lineTo(width * .15, height * .1);
  ctx.lineTo(0, height * .31);
  ctx.lineTo(-width * .15, height * .1);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#f98a35';
  ctx.lineWidth = 2;
  for (let i = 0; i < 2; i++) {
    ctx.beginPath();
    ctx.ellipse(0, 0, width * .28, height * .12, .4 + i * .5, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}
drawTrophy();
window.addEventListener('resize', drawTrophy);
