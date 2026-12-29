const PAD_DELAY_MS = 220;
const PAD_ACTIVE_MS = 150;

const composerForm = document.querySelector('.composicao');
const sequenceInput = document.querySelector('#sequencia');
const padsContainer = document.querySelector('.bateria-box');
const statusMonitor = document.querySelector('[data-som-status]');

let sequenceTimers = [];

function setMonitorStatus(text) {
  if (statusMonitor) {
    statusMonitor.textContent = text;
  }
}

function playSound(sound) {
  const audioElement = document.querySelector(`#${sound}`);
  const keyElement = document.querySelector(`.pad[data-key="${sound}"]`);

  // sound recebe o código da tecla em minúsculo (ex: "keyw") vindo do event.code.
  // `#${sound}` aponta para o <audio> e `.pad[data-key="${sound}"]` para o botão.
  if (audioElement) {
    audioElement.currentTime = 0;
    audioElement.play().catch(() => {});
  }

  if (keyElement) {
    keyElement.classList.add('is-active');
    window.setTimeout(() => {
      keyElement.classList.remove('is-active');
    }, PAD_ACTIVE_MS);
  }

  if (sound.startsWith('key')) {
    setMonitorStatus(`Pad ${sound.replace('key', '').toUpperCase()}`);
  }
}

function clearSequenceTimers() {
  sequenceTimers.forEach((timerId) => window.clearTimeout(timerId));
  sequenceTimers = [];
}

function playSequence(rawText) {
  const tokens = rawText
    .toLowerCase()
    .match(/(?:key)?[qweasdzxc]/g);

  if (!tokens || tokens.length === 0) {
    setMonitorStatus('Use letras de Q a C');
    return;
  }

  clearSequenceTimers();

  const keys = tokens.map((token) => (token.startsWith('key') ? token : `key${token}`));
  setMonitorStatus(`Tocando: ${keys.map((k) => k.replace('key', '').toUpperCase()).join(' ')}`);

  keys.forEach((sound, index) => {
    const timerId = window.setTimeout(() => {
      playSound(sound);

      if (index === keys.length - 1) {
        setMonitorStatus('Pronto para tocar');
      }
    }, index * PAD_DELAY_MS);

    sequenceTimers.push(timerId);
  });
}

document.body.addEventListener('keyup', (event) => {
  if (event.target.closest('input, textarea')) return;
  playSound(event.code.toLowerCase());
});

if (padsContainer) {
  padsContainer.addEventListener('click', (event) => {
    const pad = event.target.closest('.pad');
    if (!pad) return;

    const sound = pad.dataset.key;
    if (sound) {
      playSound(sound);
    }
  });
}

if (composerForm && sequenceInput) {
  composerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    playSequence(sequenceInput.value);
  });
}
