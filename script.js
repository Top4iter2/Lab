const audio = document.getElementById('audio');
const playBtn = document.getElementById('play-btn');
const progressWrap = document.getElementById('progress-wrap');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const audioHint = document.getElementById('audio-hint');

const hugBtn = document.getElementById('hug-btn');
const supportText = document.getElementById('support-text');
const hugCountEl = document.getElementById('hug-count');
const petalsContainer = document.getElementById('petals-container');

// Форматирование времени
function formatTime(sec) {
  if (!isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

// Плеер
playBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play().then(() => {
      playBtn.textContent = '⏸';
      audioHint.style.display = 'none';
    }).catch(() => {
      audioHint.textContent = 'Не найден файл song.mp3. Добавь его в папку с сайтом.';
      audioHint.style.color = '#ff7c93';
    });
  } else {
    audio.pause();
    playBtn.textContent = '▶';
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
  playBtn.textContent = '▶';
  progressBar.style.width = '0%';
});

progressWrap.addEventListener('click', (e) => {
  if (!audio.duration) return;
  const width = progressWrap.clientWidth;
  const clickX = e.offsetX;
  audio.currentTime = (clickX / width) * audio.duration;
});

// Поддерживающие сообщения
const messages = [
  'Ты самая сильная и красивая. Эта болезнь не имеет шансов 🌹',
  'Крепко-крепко обнимаю тебя прямо сейчас. Чувствуешь тепло? 🤍',
  'Я готов подарить тебе весь мир — только выздоравливай поскорее ❤️',
  'Можно сегодня ничего не делать, просто лежать и отдыхать. Я рядом.',
  'Твоя улыбка — моя главная слабость. Жду, когда увижу её снова ✨',
  'Даже на расстоянии я держу тебя за руку и никуда не отпускаю.',
  'Выпей глоток воды или тёплого чая за меня, хорошо? 🍵'
];

let hugCount = 0;
let lastIndex = -1;

function spawnBurst(count = 10) {
  const symbols = ['🌹', '❤️', '🤍', '✨'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'petal';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = `${Math.random() * 100}vw`;
    el.style.fontSize = `${14 + Math.random() * 14}px`;
    el.style.animationDuration = `${3 + Math.random() * 3}s`;
    petalsContainer.appendChild(el);
    setTimeout(() => el.remove(), 6500);
  }
}

hugBtn.addEventListener('click', () => {
  hugCount++;
  hugCountEl.textContent = hugCount;

  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * messages.length);
  } while (nextIndex === lastIndex);
  lastIndex = nextIndex;

  supportText.style.opacity = '0';
  setTimeout(() => {
    supportText.textContent = messages[nextIndex];
    supportText.style.opacity = '1';
  }, 180);

  spawnBurst(12);
});

// Лёгкий фоновый снегопад из лепестков
setInterval(() => {
  if (document.hidden) return;
  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.textContent = Math.random() > 0.35 ? '🌹' : '❤️';
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.fontSize = `${11 + Math.random() * 10}px`;
  petal.style.animationDuration = `${6 + Math.random() * 5}s`;
  petalsContainer.appendChild(petal);
  setTimeout(() => petal.remove(), 11500);
}, 1400);
