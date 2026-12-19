:root {
  --bg: #08080a;
  --surface: #111115;
  --line: rgba(255, 255, 255, 0.1);
  --text: #f3efee;
  --muted: #8a8386;
  --red: #d92638;
  --red-glow: rgba(217, 38, 56, 0.35);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  -webkit-tap-highlight-color: transparent;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: 'Manrope', sans-serif;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  position: relative;
}

.noise {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  opacity: 0.045;
  background-image: radial-gradient(#fff 0.6px, transparent 0.6px);
  background-size: 3px 3px;
}

.vignette {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 2;
  background:
    radial-gradient(circle at 50% 35%, rgba(217, 38, 56, 0.14), transparent 55%),
    radial-gradient(circle at 50% 50%, transparent 45%, rgba(0, 0, 0, 0.85) 100%);
}

/* Верхний бар */
.topbar {
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 22px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  border-bottom: 1px solid var(--line);
}

.freq {
  display: flex;
  align-items: center;
  gap: 8px;
  letter-spacing: 0.1em;
  color: var(--muted);
}

.live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--red);
  box-shadow: 0 0 10px var(--red);
  animation: blink 1.6s infinite ease-in-out;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.25; }
}

.tabs {
  display: flex;
  gap: 6px;
}

.tab {
  background: transparent;
  border: 1px solid transparent;
  color: var(--muted);
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.tab.active {
  color: var(--text);
  border-color: var(--red);
  background: rgba(217, 38, 56, 0.14);
}

/* Основная сцена */
.stage {
  position: relative;
  z-index: 5;
  flex: 1;
  width: 100%;
  max-width: 460px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 22px;
}

.slide {
  display: none;
  width: 100%;
  flex-direction: column;
  align-items: center;
  text-align: center;
  animation: fadeSlide 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.slide.active {
  display: flex;
}

@keyframes fadeSlide {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}

.eyebrow {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 12px;
}

.headline {
  font-family: 'Instrument Serif', serif;
  font-size: 38px;
  font-weight: 400;
  line-height: 1.06;
  margin-bottom: 24px;
}

.headline em {
  color: #ff6b78;
  font-style: italic;
}

.sub-headline {
  font-family: 'Instrument Serif', serif;
  font-size: 34px;
  font-weight: 400;
  margin-bottom: 24px;
}

/* Винил */
.turntable {
  position: relative;
  width: 224px;
  height: 224px;
  margin-bottom: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.vinyl {
  width: 214px;
  height: 214px;
  border-radius: 50%;
  background: radial-gradient(circle, #18181b 0%, #09090b 68%, #1d1d22 100%);
  border: 2px solid #222228;
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.75);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: spin 9s linear infinite;
  animation-play-state: paused;
}

.vinyl.spinning {
  animation-play-state: running;
  box-shadow: 0 22px 55px rgba(217, 38, 56, 0.22);
}

.grooves {
  position: absolute;
  inset: 14px;
  border-radius: 50%;
  background: repeating-radial-gradient(
    circle,
    transparent 0px,
    transparent 5px,
    rgba(255, 255, 255, 0.045) 6px
  );
}

.label {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #e6394a, #7d111d);
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 9px;
  letter-spacing: 0.12em;
  color: rgba(255, 255, 255, 0.9);
  gap: 5px;
}

.label-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #08080a;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.tonearm {
  position: absolute;
  top: 6px;
  right: -4px;
  width: 6px;
  height: 112px;
  background: linear-gradient(to bottom, #6d696b, #d8d4d6);
  border-radius: 4px;
  transform-origin: top center;
  transform: rotate(-18deg);
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  z-index: 4;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
}

.tonearm::before {
  content: '';
  position: absolute;
  top: -8px;
  left: -8px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #2b2b31;
  border: 2px solid #595557;
}

.tonearm.on {
  transform: rotate(16deg);
}

/* Управление плеером */
.track-line {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  text-align: left;
  margin-bottom: 10px;
}

.track-name {
  font-size: 16px;
  font-weight: 600;
}

.track-artist {
  font-size: 12px;
  color: var(--muted);
}

.time-mono {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  color: var(--muted);
}

.scrubber {
  width: 100%;
  height: 3px;
  background: rgba(255, 255, 255, 0.14);
  cursor: pointer;
  margin-bottom: 20px;
  position: relative;
}

.scrubber-fill {
  height: 100%;
  width: 0%;
  background: var(--red);
  box-shadow: 0 0 12px var(--red);
  transition: width 0.1s linear;
}

.player-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.ctrl-ghost {
  background: transparent;
  border: 1px solid var(--line);
  color: var(--muted);
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  padding: 10px 14px;
  border-radius: 999px;
  cursor: pointer;
}

.ctrl-main {
  background: var(--text);
  color: #08080a;
  border: none;
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.12em;
  padding: 13px 28px;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.2s ease, color 0.2s ease;
}

.ctrl-main.playing {
  background: var(--red);
  color: #fff;
  box-shadow: 0 0 24px var(--red-glow);
}

.ctrl-main:active {
  transform: scale(0.95);
}

.audio-error {
  margin-top: 12px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  color: #ff6b78;
  min-height: 14px;
}

/* 02: Киносубтитры */
.cinema-frame {
  width: 100%;
  min-height: 300px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.025);
  border-radius: 16px;
  padding: 36px 24px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  user-select: none;
  transition: border-color 0.25s ease;
}

.cinema-frame:active {
  border-color: var(--red);
}

.cinema-index {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  color: var(--red);
  margin-bottom: 18px;
}

.cinema-text {
  font-family: 'Instrument Serif', serif;
  font-size: 30px;
  line-height: 1.22;
  font-style: italic;
  margin-bottom: 18px;
  transition: opacity 0.25s ease;
}

.cinema-note {
  font-size: 13px;
  color: var(--muted);
  max-width: 280px;
  margin-bottom: 24px;
  transition: opacity 0.25s ease;
}

.tap-hint {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  letter-spacing: 0.12em;
  color: rgba(255, 255, 255, 0.35);
}

/* 03: Дыхание */
.breath-stage {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
}

.breath-ring {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 1px solid rgba(217, 38, 56, 0.6);
  background: radial-gradient(circle, rgba(217, 38, 56, 0.22), transparent 70%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  letter-spacing: 0.16em;
  transition: transform 3.8s ease-in-out, box-shadow 3.8s ease-in-out;
}

.breath-ring.inhale {
  transform: scale(1.48);
  box-shadow: 0 0 42px var(--red-glow);
}

.breath-ring.exhale {
  transform: scale(0.92);
  box-shadow: 0 0 10px rgba(217, 38, 56, 0.1);
}

.breath-desc {
  font-size: 13px;
  color: var(--muted);
  max-width: 290px;
  margin-bottom: 22px;
}

/* 04: Скретч-купон */
.scratch-box {
  position: relative;
  width: 100%;
  max-width: 340px;
  height: 200px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--line);
  margin-bottom: 14px;
}

.scratch-secret {
  position: absolute;
  inset: 0;
  background: linear-gradient(145deg, #1d0c10, #101014);
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.secret-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  letter-spacing: 0.16em;
  color: var(--red);
}

.scratch-secret h3 {
  font-family: 'Instrument Serif', serif;
  font-size: 28px;
  font-weight: 400;
}

.scratch-secret p {
  font-size: 12px;
  color: #ccc4c7;
  line-height: 1.5;
}

.secret-sign {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  color: var(--muted);
  margin-top: 4px;
}

#scratch-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: pointer;
}

.scratch-hint {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  color: var(--muted);
  letter-spacing: 0.1em;
}

/* Нижняя навигация */
.bottom-nav {
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px 22px;
  border-top: 1px solid var(--line);
}

.nav-arrow {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--text);
  font-size: 16px;
  cursor: pointer;
}

.nav-arrow:active {
  border-color: var(--red);
}

.nav-caption {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--muted);
}
