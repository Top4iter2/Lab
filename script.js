const introScreen = document.getElementById('intro-screen');
const openLetterBtn = document.getElementById('open-letter-btn');

const playerCard = document.getElementById('player-card');
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressWrap = document.getElementById('progress-wrap');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const audioHint = document.getElementById('audio-hint');

const hugBtn = document.getElementById('hug-btn');
const supportText = document.getElementById('support-text');
const hugCountEl = document.getElementById('hug-count');
const petalsContainer = document.getElementById('petals-container');

const reasonNumberEl = document.getElementById('reason-number');
const reasonTextEl = document.getElementById('reason-text');
const nextReasonBtn = document.getElementById('next-reason-btn');

// Открытие письма + мягкий старт музыки
openLetterBtn.addEventListener('click', () => {
  introScreen.classList.add('hidden');
  spawnBurst(18);
  audio.play()
    .then(() => setPlayingState(true))
    .catch(() => {
      // Если автозапуск заблокирован или файл не найден — пользователь сможет нажать Play сам
    });
});

function setPlayingState(isPlaying) {
  playBtn.textContent = isPlaying ? '⏸' : '▶';
  playerCard.classList.toggle('playing', isPlaying);
  if (isPlaying) audioHint.textContent = '';
}

function formatTime(sec) {
  if (!isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

playBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play()
      .then(() => setPlayingState(true))
      .catch(() => {
        audioHint.textContent = 'Проверь, что song.mp3 или song.m4a лежит рядом с index.html';
      });
  } else {
    audio.pause();
    setPlayingState(false);
  }
});

prevBtn.addEventListener('click', () => {
  audio.currentTime = Math.max(0, audio.currentTime - 10);
});

nextBtn.addEventListener('click', () => {
  if (audio.duration) {
    audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
  }
});

audio.addEventListener('loadedmetadata', () => {
  durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    const pct = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = `${pct}%`;
    currentTimeEl.textContent = formatTime(audio.currentTime);
  }
});

audio.addEventListener('ended', () => {
  setPlayingState(false);
  progressBar.style.width = '0%';
});

progressWrap.addEventListener('click', (e) => {
  if (!audio.duration) return;
  const rect = progressWrap.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  audio.currentTime = Math.max(0, Math.min(1, clickX / rect.width)) * audio.duration;
});

// Причины
const reasons = [
  'За твою улыбку, после которой любой тяжёлый день становится светлее.',
  'За то, что ты всегда верила в меня, даже когда я сам сомневался.',
  'За твой голос — я готов слушать его бесконечно.',
  'За твою нежность, доброту и то, как рядом с тобой спокойно.',
  'За то, что ты просто есть в моей жизни. Моё главное чудо 🌹'
];
let reasonIndex = 0;

nextReasonBtn.addEventListener('click', () => {
  reasonIndex = (reasonIndex + 1) % reasons.length;
  reasonTextEl.style.opacity = '0';
  reasonTextEl.style.transform = 'translateY(8px)';
  setTimeout(() => {
    reasonNumberEl.textContent = `0${reasonIndex + 1} / 0${reasons.length}`;
    reasonTextEl.textContent = reasons[reasonIndex];
    reasonTextEl.style.opacity = '1';
    reasonTextEl.style.transform = 'translateY(0)';
  }, 200);
});

// Аптечка тепла
const messages = [
  'Ты самая сильная и красивая. Эта болезнь не имеет шансов 🌹',
  'Крепко-крепко обнимаю тебя прямо сейчас. Чувствуешь тепло? 🤍',
  'Я готов подарить тебе весь мир — только выздоравливай поскорее ❤️',
  'Можно сегодня ничего не делать, просто лежать и отдыхать. Я рядом.',
  'Твоя улыбка — моя главная слабость. Жду, когда увижу её снова ✨',
  'Даже на расстоянии я держу тебя за руку и никуда не отпускаю.',
  'Выпей глоток воды или тёплого чая за меня, хорошо? 🍵'
];

let hugCount = Number(localStorage.getItem('hugCount') || 0);
hugCountEl.textContent = hugCount;
let lastMsgIndex = -1;

function spawnBurst(count = 14) {
  const symbols = ['🌹', '❤️', '🤍', '✨', '🌸'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'petal';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = `${Math.random() * 100}vw`;
    el.style.fontSize = `${14 + Math.random() * 14}px`;
    el.style.animationDuration = `${3 + Math.random() * 3.2}s`;
    petalsContainer.appendChild(el);
    setTimeout(() => el.remove(), 6500);
  }
}

hugBtn.addEventListener('click', () => {
  hugCount++;
  hugCountEl.textContent = hugCount;
  localStorage.setItem('hugCount', hugCount);

  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * messages.length);
  } while (nextIndex === lastMsgIndex);
  lastMsgIndex = nextIndex;

  supportText.style.opacity = '0';
  setTimeout(() => {
    supportText.textContent = messages[nextIndex];
    supportText.style.opacity = '1';
  }, 180);

  spawnBurst(14);
});

// Сохранение галочек чек-листа
const checkboxes = document.querySelectorAll('#care-list input[type="checkbox"]');
checkboxes.forEach((cb) => {
  const key = `care_${cb.dataset.id}`;
  cb.checked = localStorage.getItem(key) === '1';
  cb.addEventListener('change', () => {
    localStorage.setItem(key, cb.checked ? '1' : '0');
    if (cb.checked) spawnBurst(6);
  });
});

// Плавное появление карточек при скролле
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Фоновые лепестки
setInterval(() => {
  if (document.hidden) return;
  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.textContent = Math.random() > 0.35 ? '🌹' : '❤️';
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.fontSize = `${10 + Math.random() * 10}px`;
  petal.style.animationDuration = `${6.5 + Math.random() * 5}s`;
  petalsContainer.appendChild(petal);
  setTimeout(() => petal.remove(), 12000);
}, 1300);
